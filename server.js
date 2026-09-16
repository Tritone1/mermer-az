const crypto = require('crypto');
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = Number(process.env.PORT || process.argv[2] || 3000);
const worksDirectory = path.join(root, 'images', 'our-works');
const workImageExtensions = new Set(['.gif', '.jpeg', '.jpg', '.png', '.webp']);
const cloudName = process.env.CLOUDINARY_CLOUD_NAME || '';
const cloudinaryKey = process.env.CLOUDINARY_API_KEY || '';
const cloudinarySecret = process.env.CLOUDINARY_API_SECRET || '';
const adminPassword = process.env.ADMIN_PASSWORD || '';
const sessionSecret = process.env.ADMIN_SESSION_SECRET || '';
const cloudFolder = 'mermer-works';
const sessionLifetimeSeconds = 12 * 60 * 60;
const loginAttempts = new Map();

let cloudWorksCache = { expiresAt: 0, works: [] };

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
  '.webp': 'image/webp',
};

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

function cloudinaryConfigured() {
  return Boolean(cloudName && cloudinaryKey && cloudinarySecret);
}

function adminConfigured() {
  return Boolean(adminPassword && sessionSecret && cloudinaryConfigured());
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function cloudinarySignature(parameters) {
  const payload = Object.entries(parameters)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  return crypto.createHash('sha1').update(`${payload}${cloudinarySecret}`).digest('hex');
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
  const token = getCookie(req, 'mermer_admin');
  const [expiresText, signature = ''] = token.split('.');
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
  const cleaned = String(value || '').replace(/[|=<>]/g, '').trim().slice(0, maximum);
  return cleaned || fallback;
}

function slugify(value) {
  return String(value || 'new-work')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 55) || 'new-work';
}

function titleFromPublicId(publicId) {
  return publicId.split('/').pop().replace(/-\d{10,}$/, '').replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

async function cloudinaryRequest(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error?.message || `Cloudinary request failed: ${response.status}`);
  return data;
}

async function getCloudWorks(force = false) {
  if (!cloudinaryConfigured()) return [];
  if (!force && cloudWorksCache.expiresAt > Date.now()) return cloudWorksCache.works;

  const query = new URLSearchParams({
    prefix: `${cloudFolder}/`,
    max_results: '500',
    context: 'true',
    direction: 'desc',
  });
  const authorization = Buffer.from(`${cloudinaryKey}:${cloudinarySecret}`).toString('base64');
  const data = await cloudinaryRequest(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/resources/image/upload?${query}`,
    { headers: { Authorization: `Basic ${authorization}` } },
  );

  const works = (data.resources || []).map((resource) => ({
    source: 'cloudinary',
    publicId: resource.public_id,
    url: resource.secure_url,
    title: resource.context?.custom?.title || titleFromPublicId(resource.public_id),
    category: resource.context?.custom?.category || 'Yeni iş',
  }));
  cloudWorksCache = { expiresAt: Date.now() + 30_000, works };
  return works;
}

async function getLocalWorks() {
  const entries = await fs.promises.readdir(worksDirectory, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && workImageExtensions.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => ({ source: 'local', file: entry.name }))
    .sort((left, right) => left.file.localeCompare(right.file, 'en', { numeric: true }));
}

async function handleApi(req, res, pathname) {
  if (pathname === '/api/works' && (req.method === 'GET' || req.method === 'HEAD')) {
    try {
      const localWorks = await getLocalWorks();
      let cloudWorks = [];
      try {
        cloudWorks = await getCloudWorks();
      } catch (error) {
        console.error('Cloudinary gallery error:', error.message);
      }
      const body = JSON.stringify({ works: [...cloudWorks, ...localWorks] });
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
    sendJson(res, 200, { configured: adminConfigured(), authenticated: isAuthenticated(req) });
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
      const { password } = await readJson(req);
      if (!safeEqual(password || '', adminPassword)) {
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
    try {
      sendJson(res, 200, { works: await getCloudWorks(true) });
    } catch (error) {
      sendJson(res, 502, { error: error.message });
    }
    return true;
  }

  if (pathname === '/api/admin/sign-upload' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return true;
    try {
      const input = await readJson(req);
      const title = cleanText(input.title, 'Yeni iş');
      const category = cleanText(input.category, 'Yeni iş', 60);
      const timestamp = Math.floor(Date.now() / 1000);
      const publicId = `${cloudFolder}/${slugify(title)}-${Date.now()}`;
      const context = `title=${title}|category=${category}`;
      const parameters = { context, public_id: publicId, timestamp };
      sendJson(res, 200, {
        apiKey: cloudinaryKey,
        cloudName,
        parameters,
        signature: cloudinarySignature(parameters),
      });
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (pathname === '/api/admin/delete' && req.method === 'POST') {
    if (!requireAdmin(req, res)) return true;
    try {
      const { publicId } = await readJson(req);
      if (typeof publicId !== 'string' || !publicId.startsWith(`${cloudFolder}/`)) {
        sendJson(res, 400, { error: 'Invalid image identifier' });
        return true;
      }
      const timestamp = Math.floor(Date.now() / 1000);
      const parameters = { public_id: publicId, timestamp };
      const body = new URLSearchParams({
        ...parameters,
        api_key: cloudinaryKey,
        signature: cloudinarySignature(parameters),
      });
      const result = await cloudinaryRequest(
        `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/destroy`,
        { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body },
      );
      cloudWorksCache.expiresAt = 0;
      sendJson(res, 200, { ok: result.result === 'ok' || result.result === 'not found' });
    } catch (error) {
      sendJson(res, 502, { error: error.message });
    }
    return true;
  }

  return false;
}

const server = http.createServer(async (req, res) => {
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

  if (pathname === '/') pathname = '/index.html';
  if (pathname === '/admin') pathname = '/admin.html';
  const relativePath = pathname.replace(/^[/\\]+/, '');
  const filePath = path.resolve(root, relativePath);
  const rootPrefix = root.endsWith(path.sep) ? root : `${root}${path.sep}`;

  if (filePath !== root && !filePath.startsWith(rootPrefix)) {
    send(res, 403, 'Forbidden');
    return;
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      send(res, 404, 'Not found');
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = contentTypes[extension] || 'application/octet-stream';
    const cacheControl = extension === '.html' ? 'no-cache' : 'public, max-age=86400';

    res.writeHead(200, {
      'Content-Type': contentType,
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
    stream.on('error', () => {
      if (!res.headersSent) send(res, 500, 'Server error');
      else res.destroy();
    });
    stream.pipe(res);
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Mərmər site listening on port ${port}`);
});
