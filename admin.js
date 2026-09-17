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
        const source = document.createElement("p");
        source.className = "admin-card-source";
        source.textContent = work.source === "upload" ? "Onlayn yüklənib" : "Sayt şəkli";
        const editor = document.createElement("form");
        editor.className = "admin-card-editor";

        const titleLabel = document.createElement("label");
        titleLabel.textContent = "Başlıq";
        const titleInput = document.createElement("input");
        titleInput.type = "text";
        titleInput.maxLength = 100;
        titleInput.value = work.title;

        const categoryLabel = document.createElement("label");
        categoryLabel.textContent = "Kateqoriya";
        const categoryInput = document.createElement("input");
        categoryInput.type = "text";
        categoryInput.maxLength = 60;
        categoryInput.value = work.category;

        const orderLabel = document.createElement("label");
        orderLabel.textContent = "Sıra";
        const orderInput = document.createElement("input");
        orderInput.type = "number";
        orderInput.value = work.order;

        const toggles = document.createElement("div");
        toggles.className = "admin-card-toggles";
        const visibleLabel = document.createElement("label");
        const visibleInput = document.createElement("input");
        visibleInput.type = "checkbox";
        visibleInput.checked = work.visible !== false;
        visibleLabel.append(visibleInput, " Portfolio səhifəsində göstər");
        const featuredLabel = document.createElement("label");
        const featuredInput = document.createElement("input");
        featuredInput.type = "checkbox";
        featuredInput.checked = work.featured === true;
        featuredLabel.append(featuredInput, " Ana səhifədə göstər");
        toggles.append(visibleLabel, featuredLabel);

        const actions = document.createElement("div");
        actions.className = "admin-card-actions";
        const save = document.createElement("button");
        save.type = "submit";
        save.textContent = "Yadda saxla";
        actions.append(save);

        if (work.source === "upload") {
          const remove = document.createElement("button");
          remove.type = "button";
          remove.className = "danger-button";
          remove.textContent = "Şəkli sil";
          remove.addEventListener("click", async () => {
            if (!window.confirm(`“${titleInput.value}” şəklini silmək istəyirsiniz?`)) return;
            remove.disabled = true;
            try {
              await request("/api/admin/delete", {
                method: "POST",
                body: JSON.stringify({ id: work.id }),
              });
              await loadWorks();
            } catch (error) {
              message.textContent = error.message;
              remove.disabled = false;
            }
          });
          actions.append(remove);
        }

        editor.addEventListener("submit", async (event) => {
          event.preventDefault();
          save.disabled = true;
          message.textContent = "";
          try {
            await request("/api/admin/update", {
              method: "POST",
              body: JSON.stringify({
                id: work.id,
                title: titleInput.value,
                category: categoryInput.value,
                order: orderInput.value,
                visible: visibleInput.checked,
                featured: featuredInput.checked,
              }),
            });
            message.textContent = "Dəyişikliklər yadda saxlanıldı.";
            await loadWorks();
          } catch (error) {
            message.textContent = error.message;
          } finally {
            save.disabled = false;
          }
        });

        editor.append(
          titleLabel,
          titleInput,
          categoryLabel,
          categoryInput,
          orderLabel,
          orderInput,
          toggles,
          actions,
        );
        content.append(source, editor);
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
        body: JSON.stringify({
          username: loginForm.username.value,
          password: loginForm.password.value,
        }),
      });
      loginForm.reset();
      loginForm.username.value = "admin";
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
        const formData = new FormData();
        formData.append("photo", file);
        formData.append("title", title);
        formData.append("category", category);
        const upload = await fetch("/api/admin/upload", {
          method: "POST",
          credentials: "same-origin",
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
