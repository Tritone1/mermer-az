(() => {
  "use strict";

  const setupPanel = document.querySelector("#setup-panel");
  const loginPanel = document.querySelector("#login-panel");
  const dashboard = document.querySelector("#dashboard");
  const loginForm = document.querySelector("#login-form");
  const uploadForm = document.querySelector("#upload-form");
  const logoutButton = document.querySelector("#logout-button");
  const refreshButton = document.querySelector("#refresh-button");
  const grid = document.querySelector("#admin-grid");
  const message = document.querySelector("#message");
  const progress = document.querySelector("#upload-progress");

  async function request(url, options = {}) {
    const response = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `Request failed: ${response.status}`);
    return data;
  }

  function filenameTitle(file) {
    return file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "Yeni iş";
  }

  function showAuthenticated(authenticated) {
    loginPanel.hidden = authenticated;
    dashboard.hidden = !authenticated;
    logoutButton.hidden = !authenticated;
  }

  async function loadWorks() {
    grid.textContent = "Yüklənir…";
    try {
      const { works } = await request("/api/admin/works");
      grid.replaceChildren();
      if (!works.length) {
        grid.textContent = "Hələ onlayn şəkil əlavə edilməyib.";
        return;
      }

      works.forEach((work) => {
        const card = document.createElement("article");
        card.className = "admin-card";
        const image = document.createElement("img");
        image.src = work.url;
        image.alt = work.title;
        image.loading = "lazy";
        const content = document.createElement("div");
        content.className = "admin-card-content";
        const title = document.createElement("h3");
        title.textContent = work.title;
        const category = document.createElement("p");
        category.textContent = work.category;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Sil";
        remove.addEventListener("click", async () => {
          if (!window.confirm(`“${work.title}” şəklini silmək istəyirsiniz?`)) return;
          remove.disabled = true;
          try {
            await request("/api/admin/delete", {
              method: "POST",
              body: JSON.stringify({ publicId: work.publicId }),
            });
            await loadWorks();
          } catch (error) {
            message.textContent = error.message;
            remove.disabled = false;
          }
        });
        content.append(title, category, remove);
        card.append(image, content);
        grid.append(card);
      });
    } catch (error) {
      grid.textContent = "";
      message.textContent = error.message;
    }
  }

  async function initialize() {
    try {
      const status = await request("/api/admin/status");
      if (!status.configured) {
        setupPanel.hidden = false;
        return;
      }
      showAuthenticated(status.authenticated);
      if (status.authenticated) await loadWorks();
    } catch (error) {
      message.textContent = error.message;
    }
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "";
    try {
      await request("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password: loginForm.password.value }),
      });
      loginForm.reset();
      showAuthenticated(true);
      await loadWorks();
    } catch (error) {
      message.textContent = error.message;
    }
  });

  uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "";
    const files = [...uploadForm.photos.files];
    const category = uploadForm.category.value.trim() || "Yeni iş";
    const singleTitle = uploadForm.title.value.trim();
    if (!files.length) return;

    try {
      for (let index = 0; index < files.length; index += 1) {
        const file = files[index];
        if (!file.type.startsWith("image/")) throw new Error(`${file.name} şəkil deyil.`);
        if (file.size > 15 * 1024 * 1024) throw new Error(`${file.name} 15 MB-dan böyükdür.`);
        const title = files.length === 1 && singleTitle ? singleTitle : filenameTitle(file);
        progress.textContent = `${index + 1} / ${files.length}: ${file.name} yüklənir…`;
        const signed = await request("/api/admin/sign-upload", {
          method: "POST",
          body: JSON.stringify({ title, category }),
        });
        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", signed.apiKey);
        formData.append("signature", signed.signature);
        Object.entries(signed.parameters).forEach(([key, value]) => formData.append(key, value));
        const upload = await fetch(`https://api.cloudinary.com/v1_1/${signed.cloudName}/image/upload`, {
          method: "POST",
          body: formData,
        });
        const result = await upload.json().catch(() => ({}));
        if (!upload.ok) throw new Error(result.error?.message || `${file.name} yüklənmədi.`);
      }
      progress.textContent = `${files.length} şəkil uğurla yükləndi.`;
      uploadForm.reset();
      uploadForm.category.value = "Yeni iş";
      await loadWorks();
    } catch (error) {
      progress.textContent = "";
      message.textContent = error.message;
    }
  });

  refreshButton.addEventListener("click", loadWorks);
  logoutButton.addEventListener("click", async () => {
    await request("/api/admin/logout", { method: "POST", body: "{}" });
    showAuthenticated(false);
  });

  initialize();
})();
