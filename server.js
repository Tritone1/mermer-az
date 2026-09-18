const crypto = require('crypto');
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = Number(process.env.PORT || process.argv[2] || 3000);
const worksDirectory = path.join(root, 'images', 'our-works');
const volumeMount = process.env.RAILWAY_VOLUME_MOUNT_PATH || '';
const uploadsDirectory = volumeMount || path.join(root, 'uploads');
const metadataPath = path.join(uploadsDirectory, 'works.json');
const settingsPath = path.join(uploadsDirectory, 'works-settings.json');
const defaultWorksPath = path.join(root, 'works-data.json');
const workImageExtensions = new Set(['.gif', '.jpeg', '.jpg', '.png', '.webp']);
const adminUsername = process.env.ADMIN_USERNAME || 'admin';
const adminPassword = process.env.ADMIN_PASSWORD || '';
const sessionSecret = process.env.ADMIN_SESSION_SECRET || '';
const sessionLifetimeSeconds = 12 * 60 * 60;
const maximumUploadBytes = 15 * 1024 * 1024;
const loginAttempts = new Map();

let storageReady = false;
try {
  fs.mkdirSync(uploadsDirectory, { recursive: true });
  storageReady = true;
} catch (error) {
  console.error('Upload storage unavailable:', error.message);
}

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
};

const uploadTypes = new Map([
  ['image/gif', '.gif'],
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
]);

function send(res, status, body, type = 'text/plain; charset=utf-8', headers = {}) {
  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(body);
}

function sendJson(res, status, value, headers = {}) {
  send(res, status, JSON.stringify(value), 'application/json; charset=utf-8', headers);
}

function readJson(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('Request too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function readUploadForm(req) {
  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > maximumUploadBytes + 128 * 1024) throw new Error('Image is larger than 15 MB');
  const webRequest = new Request('http://localhost/api/admin/upload', {
    method: 'POST',
    headers: req.headers,
    body: req,
    duplex: 'half',
  });
  return webRequest.formData();
}

function adminConfigured() {
  const persistentStorageAvailable = process.env.NODE_ENV !== 'production' || Boolean(volumeMount);
  return Boolean(adminPassword && sessionSecret && storageReady && persistentStorageAvailable);
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function createSessionToken() {
  const expires = Math.floor(Date.now() / 1000) + sessionLifetimeSeconds;
  const signature = crypto.createHmac('sha256', sessionSecret).update(String(expires)).digest('hex');
  return `${expires}.${signature}`;
}

function getCookie(req, name) {
  const cookies = String(req.headers.cookie || '').split(';');
  for (const cookie of cookies) {
    const [key, ...value] = cookie.trim().split('=');
    if (key === name) return decodeURIComponent(value.join('='));
  }
  return '';
}

function isAuthenticated(req) {
  if (!adminConfigured()) return false;
  const [expiresText, signature = ''] = getCookie(req, 'mermer_admin').split('.');
  const expires = Number(expiresText);
  if (!Number.isFinite(expires) || expires <= Math.floor(Date.now() / 1000)) return false;
  const expected = crypto.createHmac('sha256', sessionSecret).update(expiresText).digest('hex');
  return safeEqual(signature, expected);
}

function requireAdmin(req, res) {
  if (!isAuthenticated(req)) {
    sendJson(res, 401, { error: 'Authentication required' });
    return false;
  }
  return true;
}

function cleanText(value, fallback, maximum = 100) {
  const cleaned = String(value || '').replace(/[<>]/g, '').trim().slice(0, maximum);
  return cleaned || fallback;
}

function titleFromFilename(filename) {
  return path.basename(filename, path.extname(filename)).replace(/[-_]+/g, ' ').trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase()) || 'Yeni iş';
}

function validImageBytes(buffer, mimeType) {
  if (mimeType === 'image/jpeg') return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (mimeType === 'image/png') return buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (mimeType === 'image/gif') return buffer.length >= 6 && ['GIF87a', 'GIF89a'].includes(buffer.subarray(0, 6).toString('ascii'));
  if (mimeType === 'image/webp') return buffer.length >= 12 && buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  return false;
}

async function getUploadedWorks() {
  try {
    const data = JSON.parse(await fs.promises.readFile(metadataPath, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    if (error.code !== 'ENOENT') console.error('Unable to read upload metadata:', error.message);
    return [];
  }
}

async function saveUploadedWorks(works) {
  const temporaryPath = `${metadataPath}.${process.pid}.tmp`;
  await fs.promises.writeFile(temporaryPath, JSON.stringify(works, null, 2), 'utf8');
  try {
    await fs.promises.rename(temporaryPath, metadataPath);
  } catch (error) {
    if (process.platform !== 'win32') throw error;
    await fs.promises.rm(metadataPath, { force: true });
    await fs.promises.rename(temporaryPath, metadataPath);
  }
}

async function getWorkSettings() {
  try {
    const data = JSON.parse(await fs.promises.readFile(settingsPath, 'utf8'));
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  } catch (error) {
    if (error.code !== 'ENOENT') console.error('Unable to read gallery settings:', error.message);
    return {};
  }
}

async function saveWorkSettings(settings) {
  const temporaryPath = `${settingsPath}.${process.pid}.tmp`;
  await fs.promises.writeFile(temporaryPath, JSON.stringify(settings, null, 2), 'utf8');
  try {
    await fs.promises.rename(temporaryPath, settingsPath);
  } catch (error) {
    if (process.platform !== 'win32') throw error;
    await fs.promises.rm(settingsPath, { force: true });
    await fs.promises.rename(temporaryPath, settingsPath);
  }
}

async function getLocalWorks() {
  const defaults = JSON.parse(await fs.promises.readFile(defaultWorksPath, 'utf8'));
  const defaultByFile = new Map(defaults.map((work) => [work.file, work]));
  const entries = await fs.promises.readdir(worksDirectory, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && workImageExtensions.has(path.extname(entry.name).toLowerCase()))
    .sort((left, right) => left.name.localeCompare(right.name, 'en', { numeric: true }))
    .map((entry, index) => {
      const defaultsForWork = defaultByFile.get(entry.name) || {};
      return {
        id: `local:${entry.name}`,
        source: 'local',
        file: entry.name,
        url: `images/our-works/${entry.name}`,
        title: defaultsForWork.title || titleFromFilename(entry.name),
        category: defaultsForWork.category || 'Yeni iş',
        featured: Boolean(defaultsForWork.featured),
        visible: true,
        order: 1000 + index,
      };
    });
}

async function getManagedWorks() {
  const [localWorks, uploadedWorks, settings] = await Promise.all([
    getLocalWorks(),
    getUploadedWorks(),
    getWorkSettings(),
  ]);
  const onlineWorks = uploadedWorks.map((work, index) => ({
    ...work,
    source: 'upload',
    url: `/uploads/${encodeURIComponent(work.file)}`,
    featured: false,
    visible: true,
    order: index,
  }));

  return [...onlineWorks, ...localWorks]
    .map((work) => ({ ...work, ...(settings[work.id] || {}) }))
    .sort((left, right) => Number(left.order) - Number(right.order));
}

async function handleApi(req, res, pathname) {
  if (pathname === '/api/works' && (req.method === 'GET' || req.method === 'HEAD')) {
    try {
      const works = (await getManagedWorks()).filter((work) => work.visible !== false);
      const body = JSON.stringify({ works });
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch {
      sendJson(res, 500, { error: 'Unable to read works gallery' });
    }
    return true;
  }

  if (pathname === '/api/admin/status' && req.method === 'GET') {
    sendJson(res, 200, {
      configured: adminConfigured(),
      authenticated: isAuthenticated(req),
      volumeConnected: Boolean(volumeMount),
    });
    return true;
  }

  if (pathname === '/api/admin/login' && req.method === 'POST') {
    if (!adminConfigured()) {
      sendJson(res, 503, { error: 'Admin uploads are not configured yet' });
      return true;
    }
    const client = req.socket.remoteAddress || 'unknown';
    const attempt = loginAttempts.get(client) || { failures: 0, blockedUntil: 0 };
    if (attempt.blockedUntil > Date.now()) {
      sendJson(res, 429, { error: 'Too many attempts. Try again later.' });
      return true;
    }
    try {
      const { username, password } = await readJson(req);
      if (!safeEqual(username || '', adminUsername) || !safeEqual(password || '', adminPassword)) {
        attempt.failures += 1;
        if (attempt.failures >= 5) attempt.blockedUntil = Date.now() + 10 * 60 * 1000;
        loginAttempts.set(client, attempt);
        sendJson(res, 401, { error: 'Incorrect password' });
        return true;
      }
      loginAttempts.delete(client);
      const secure = String(req.headers['x-forwarded-proto'] || '').includes('https') ? '; Secure' : '';
      const cookie = `mermer_admin=${encodeURIComponent(createSessionToken())}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${sessionLifetimeSeconds}${secure}`;
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookie });
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (pathname === '/api/admin/logout' && req.method === 'POST') {
    sendJson(res, 200, { ok: true }, {
      'Set-Cookie': 'mermer_admin=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0',
    });
    return true;
  }

  if (pathname === '/api/admin/works' && req.method === 'GET') {
    if (!requireAdmin(req, res)) return true;
    sendJson(res, 200, { works: await getManagedWorks() });
    return true;
  }

  if (pathname === '/api/admin/update' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return true;
    try {
      const input = await readJson(req);
      const works = await getManagedWorks();
      const work = works.find((item) => item.id === input.id);
      if (!work) {
        sendJson(res, 404, { error: 'Image not found' });
        return true;
      }
      const settings = await getWorkSettings();
      settings[work.id] = {
        title: cleanText(input.title, work.title),
        category: cleanText(input.category, work.category, 60),
        visible: input.visible !== false,
        featured: input.featured === true,
        order: Number.isFinite(Number(input.order)) ? Number(input.order) : work.order,
      };
      await saveWorkSettings(settings);
      sendJson(res, 200, { ok: true });
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (pathname === '/api/admin/upload' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return true;
    let storedPath = '';
    try {
      const form = await readUploadForm(req);
      const photo = form.get('photo');
      if (!photo || typeof photo.arrayBuffer !== 'function') throw new Error('Choose an image to upload');
      if (photo.size > maximumUploadBytes) throw new Error('Image is larger than 15 MB');
      const extension = uploadTypes.get(photo.type);
      if (!extension) throw new Error('Only JPG, PNG, WebP, and GIF images are allowed');
      const buffer = Buffer.from(await photo.arrayBuffer());
      if (!validImageBytes(buffer, photo.type)) throw new Error('The selected file is not a valid image');

      const id = crypto.randomUUID();
      const file = `${Date.now()}-${id}${extension}`;
      storedPath = path.join(uploadsDirectory, file);
      await fs.promises.writeFile(storedPath, buffer, { flag: 'wx' });
      const work = {
        id,
        file,
        title: cleanText(form.get('title'), titleFromFilename(photo.name)),
        category: cleanText(form.get('category'), 'Yeni iş', 60),
        createdAt: new Date().toISOString(),
      };
      const works = await getUploadedWorks();
      works.unshift(work);
      await saveUploadedWorks(works);
      sendJson(res, 201, { work });
    } catch (error) {
      if (storedPath) await fs.promises.rm(storedPath, { force: true }).catch(() => {});
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (pathname === '/api/admin/delete' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return true;
    try {
      const { id } = await readJson(req);
      const works = await getUploadedWorks();
      const work = works.find((item) => item.id === id);
      if (!work) {
        sendJson(res, 404, { error: 'Image not found' });
        return true;
      }
      const remaining = works.filter((item) => item.id !== id);
      await saveUploadedWorks(remaining);
      await fs.promises.rm(path.join(uploadsDirectory, path.basename(work.file)), { force: true });
      const settings = await getWorkSettings();
      delete settings[id];
      await saveWorkSettings(settings);
      sendJson(res, 200, { ok: true });
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  return false;
}

function serveFile(req, res, filePath, cacheControl = 'public, max-age=86400') {
  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      send(res, 404, 'Not found');
      return;
    }
    const extension = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': contentTypes[extension] || 'application/octet-stream',
      'Content-Length': stats.size,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const requestHost = String(req.headers.host || '').split(':')[0].toLowerCase();
  if (requestHost === 'mermer-az-production.up.railway.app') {
    res.writeHead(308, { Location: `https://mermerart.az${req.url}` });
    res.end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    send(res, 400, 'Bad request');
    return;
  }

  if (pathname.startsWith('/api/')) {
    if (await handleApi(req, res, pathname)) return;
    sendJson(res, 404, { error: 'Not found' });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'Method not allowed');
    return;
  }

  if (pathname.startsWith('/uploads/')) {
    const filename = pathname.slice('/uploads/'.length);
    if (!filename || filename !== path.basename(filename) || !workImageExtensions.has(path.extname(filename).toLowerCase())) {
      send(res, 404, 'Not found');
      return;
    }
    serveFile(req, res, path.join(uploadsDirectory, filename));
    return;
  }

  if (pathname === '/') pathname = '/index.html';
  if (pathname === '/admin') pathname = '/admin.html';
  const relativePath = pathname.replace(/^[/\\]+/, '');
  const filePath = path.resolve(root, relativePath);
  const rootPrefix = root.endsWith(path.sep) ? root : `${root}${path.sep}`;
  if (filePath !== root && !filePath.startsWith(rootPrefix)) {
    send(res, 403, 'Forbidden');
    return;
  }
  const extension = path.extname(filePath).toLowerCase();
  const cacheControl = ['.html', '.css', '.js'].includes(extension)
    ? 'no-cache, must-revalidate'
    : 'public, max-age=86400';
  serveFile(req, res, filePath, cacheControl);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Mərmər site listening on port ${port}`);
});
