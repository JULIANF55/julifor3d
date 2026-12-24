/**
 * JuliFor3D — Lógica de la página pública (index.html)
 */

(function () {
  const DS = window.JuliForData;
  const COLORS = DS.AVAILABLE_COLORS || [];

  const state = {
    categories: [],
    products: [],
    selectedCategory: "all",
    searchQuery: "",
    sortBy: "featured",
    selectedFile: null,
    activeModalProduct: null,
    modalGallery: [],
    modalIndex: 0,
    modalSelectedColors: [],
    modalSelectedSize: "estandar",
    ideaSelectedColors: [],
    lastFocusedEl: null
  };

  // Referencias del DOM
  const els = {
    navToggle: document.getElementById("navToggle"),
    navLinks: document.getElementById("navLinks"),

    // Hero showcase
    heroPreviewBtn: document.getElementById("heroPreviewBtn"),
    heroMainImg: document.getElementById("heroMainImg"),
    heroProductTitle: document.getElementById("heroProductTitle"),
    heroProductPrice: document.getElementById("heroProductPrice"),
    heroThumbs: document.getElementById("heroThumbs"),

    // Catálogo
    catalogSearch: document.getElementById("catalogSearch"),
    catalogSort: document.getElementById("catalogSort"),
    catalogCount: document.getElementById("catalogCount"),
    categoryFilters: document.getElementById("categoryFilters"),
    catalogGrid: document.getElementById("catalogGrid"),

    // Sección de 12 colores
    colorsCatalogGrid: document.getElementById("colorsCatalogGrid"),

    // Modal producto y galería
    productModal: document.getElementById("productModal"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalProductImg: document.getElementById("modalProductImg"),
    galleryPrevBtn: document.getElementById("galleryPrevBtn"),
    galleryNextBtn: document.getElementById("galleryNextBtn"),
    galleryCounter: document.getElementById("galleryCounter"),
    modalThumbs: document.getElementById("modalThumbs"),
    modalProductCat: document.getElementById("modalProductCat"),
    modalProductTitle: document.getElementById("modalProductTitle"),
    modalProductPrice: document.getElementById("modalProductPrice"),
    modalProductDesc: document.getElementById("modalProductDesc"),
    modalColorChips: document.getElementById("modalColorChips"),
    modalSelectedColorsLabel: document.getElementById("modalSelectedColorsLabel"),
    modalSizeOptions: document.getElementById("modalSizeOptions"),
    modalWhatsappBtn: document.getElementById("modalWhatsappBtn"),

    // Formulario Mi idea
    ideaForm: document.getElementById("ideaForm"),
    ideaColors: document.getElementById("ideaColors"),
    ideaMulticolor: document.getElementById("ideaMulticolor"),
    ideaColorChips: document.getElementById("ideaColorChips"),
    ideaFile: document.getElementById("ideaFile"),
    fileDropzone: document.getElementById("fileDropzone"),
    fileSelectedPill: document.getElementById("fileSelectedPill"),
    fileSelectedName: document.getElementById("fileSelectedName"),
    fileClearBtn: document.getElementById("fileClearBtn"),
    ideaSubmitBtn: document.getElementById("ideaSubmitBtn"),
    ideaFeedback: document.getElementById("ideaFeedback"),

    toastContainer: document.getElementById("toastContainer")
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, type = "info") {
    if (!els.toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    els.toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add("visible");
    });

    setTimeout(() => {
      toast.classList.remove("visible");
      setTimeout(() => toast.remove(), 240);
    }, 3600);
  }

  // ---- Navbar móvil + active link al hacer scroll ----
  function initNavbar() {
    if (!els.navToggle || !els.navLinks) return;

    els.navToggle.addEventListener("click", () => {
      const isOpen = els.navLinks.classList.toggle("open");
      els.navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    const links = Array.from(els.navLinks.querySelectorAll("a"));
    links.forEach((link) => {
      link.addEventListener("click", () => {
        els.navLinks.classList.remove("open");
        els.navToggle.setAttribute("aria-expanded", "false");
      });
    });

    const sections = links
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  // ---- Showcase real del Hero ----
  function initHeroShowcase() {
    if (!els.heroThumbs || !els.heroMainImg || !els.heroPreviewBtn) return;

    const thumbButtons = Array.from(els.heroThumbs.querySelectorAll(".hero-thumb-btn"));

    thumbButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.heroSrc;
        const name = btn.dataset.heroName || "";
        const price = btn.dataset.heroPrice || "";
        const prodId = btn.dataset.heroId || "";

        if (src) {
          els.heroMainImg.style.opacity = "0.55";
          els.heroMainImg.src = src;
          els.heroMainImg.alt = `${name} impresa en 3D multicolor por JuliFor3D`;
          requestAnimationFrame(() => {
            els.heroMainImg.style.opacity = "1";
          });
        }
        if (els.heroProductTitle) els.heroProductTitle.textContent = name;
        if (els.heroProductPrice) els.heroProductPrice.textContent = price;
        els.heroPreviewBtn.dataset.productId = prodId;
        els.heroPreviewBtn.setAttribute("aria-label", `Ver detalles de ${name}`);

        thumbButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-pressed", String(isActive));
        });
      });
    });

    els.heroPreviewBtn.addEventListener("click", () => {
      const prodId = els.heroPreviewBtn.dataset.productId;
      const product =
        state.products.find((p) => p.id === prodId) || state.products[0];
      if (product) {
        openProductModal(product);
      } else {
        const catalogSection = document.getElementById("catalogo");
        if (catalogSection) catalogSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  function syncHeroWithCatalog(products) {
    if (!Array.isArray(products) || !products.length || !els.heroThumbs) return;
    const featured = products.slice(0, 4);
    const first = featured[0];
    if (!first) return;

    const firstImg = DS.resolveAssetUrl(
      (Array.isArray(first.gallery) && first.gallery[0]) || first.image_url
    );
    if (els.heroMainImg && firstImg) {
      els.heroMainImg.src = firstImg;
      els.heroMainImg.alt = `${first.name} impresa en 3D por JuliFor3D`;
    }
    if (els.heroProductTitle) els.heroProductTitle.textContent = first.name || "";
    if (els.heroProductPrice) els.heroProductPrice.textContent = DS.formatCOP(first.price_cop);
    if (els.heroPreviewBtn) {
      els.heroPreviewBtn.dataset.productId = first.id;
      els.heroPreviewBtn.setAttribute("aria-label", `Ver detalles de ${first.name}`);
    }

    els.heroThumbs.innerHTML = featured
      .map((prod, idx) => {
        const fullSrc = DS.resolveAssetUrl(
          (Array.isArray(prod.gallery) && prod.gallery[0]) || prod.image_url
        );
        const thumbSrc = DS.resolveAssetUrl(prod.image_url);
        return `
          <button
            type="button"
            class="hero-thumb-btn ${idx === 0 ? "active" : ""}"
            data-hero-src="${escapeHtml(fullSrc)}"
            data-hero-name="${escapeHtml(prod.name)}"
            data-hero-price="${escapeHtml(DS.formatCOP(prod.price_cop))}"
            data-hero-id="${escapeHtml(prod.id)}"
            aria-label="Mostrar ${escapeHtml(prod.name)}"
            aria-pressed="${idx === 0 ? "true" : "false"}"
          >
            <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(prod.name)}" width="160" height="120" decoding="async" />
          </button>
        `;
      })
      .join("");

    initHeroShowcase();
  }

  // ---- Renderizar sección de 12 colores disponibles ----
  function renderColorsShowcase() {
    if (!els.colorsCatalogGrid || !COLORS.length) return;

    els.colorsCatalogGrid.innerHTML = COLORS.map(
      (c) => `
        <div class="color-card">
          <span
            class="color-swatch ${c.silk ? "silk" : ""}"
            style="background-color: ${escapeHtml(c.hex)};"
            aria-hidden="true"
          ></span>
          <div class="color-card-info">
            <span class="color-card-name">${escapeHtml(c.name)}</span>
            <span class="color-card-material">${escapeHtml(c.material)}</span>
          </div>
        </div>
      `
    ).join("");
  }

  // ---- Selector rápido de colores en formulario Mi Idea ----
  function renderIdeaColorChips() {
    if (!els.ideaColorChips || !COLORS.length) return;

    els.ideaColorChips.innerHTML = COLORS.map((c) => {
      const isSelected = state.ideaSelectedColors.includes(c.name);
      return `
        <button
          type="button"
          class="color-chip ${isSelected ? "selected" : ""}"
          data-idea-color="${escapeHtml(c.name)}"
          aria-pressed="${isSelected}"
        >
          <span class="chip-dot ${c.silk ? "silk" : ""}" style="background-color: ${escapeHtml(c.hex)};"></span>
          <span>${escapeHtml(c.name)}</span>
        </button>
      `;
    }).join("");

    els.ideaColorChips.querySelectorAll(".color-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.ideaColor;
        const idx = state.ideaSelectedColors.indexOf(name);
        if (idx >= 0) {
          state.ideaSelectedColors.splice(idx, 1);
        } else {
          state.ideaSelectedColors.push(name);
        }
        if (els.ideaColors) {
          els.ideaColors.value = state.ideaSelectedColors.join(", ");
        }
        if (els.ideaMulticolor && state.ideaSelectedColors.length >= 2) {
          els.ideaMulticolor.checked = true;
        }
        renderIdeaColorChips();
      });
    });
  }

  // ---- Catálogo ----
  async function loadCatalog() {
    try {
      const [categories, products] = await Promise.all([
        DS.getCategories(),
        DS.getPublicProducts()
      ]);
      state.categories = categories;
      state.products = products;
      if (DS.isLiveMode && products.length) {
        syncHeroWithCatalog(products);
      }
      renderCategoryFilters();
      renderCatalog();
    } catch (err) {
      console.error("Error cargando catálogo:", err);
      if (els.catalogCount) els.catalogCount.textContent = "Error al cargar el catálogo";
      els.catalogGrid.innerHTML = `
        <div class="catalog-empty">
          <h3>No pudimos cargar el catálogo</h3>
          <p>Verifica tu conexión e intenta recargar la página.</p>
        </div>
      `;
    }
  }

  function renderCategoryFilters() {
    const countByCat = new Map();
    state.products.forEach((p) => {
      const cid = p.category_id || "none";
      countByCat.set(cid, (countByCat.get(cid) || 0) + 1);
    });

    const buttons = [
      { id: "all", name: "Todos", count: state.products.length },
      ...state.categories.map((c) => ({
        id: c.id,
        name: c.name,
        count: countByCat.get(c.id) || 0
      }))
    ];

    els.categoryFilters.innerHTML = buttons
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-pill ${state.selectedCategory === cat.id ? "active" : ""}"
            data-category="${escapeHtml(cat.id)}"
            aria-pressed="${state.selectedCategory === cat.id}"
          >
            ${escapeHtml(cat.name)} <span class="filter-count">(${cat.count})</span>
          </button>
        `
      )
      .join("");

    els.categoryFilters.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCategory = btn.dataset.category;
        renderCategoryFilters();
        renderCatalog();
      });
    });
  }

  function sortProducts(list) {
    const copy = [...list];
    if (state.sortBy === "price-asc") {
      copy.sort((a, b) => {
        const pa = a.price_cop > 0 ? a.price_cop : Number.MAX_SAFE_INTEGER;
        const pb = b.price_cop > 0 ? b.price_cop : Number.MAX_SAFE_INTEGER;
        return pa - pb;
      });
    } else if (state.sortBy === "price-desc") {
      copy.sort((a, b) => {
        const pa = a.price_cop > 0 ? a.price_cop : -1;
        const pb = b.price_cop > 0 ? b.price_cop : -1;
        return pb - pa;
      });
    } else if (state.sortBy === "name-asc") {
      copy.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "es"));
    } else {
      copy.sort((a, b) => (a.featured_order || 999) - (b.featured_order || 999));
    }
    return copy;
  }

  function renderCatalog() {
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = sortProducts(
      state.products.filter((prod) => {
        const matchesCat =
          state.selectedCategory === "all" ||
          prod.category_id === state.selectedCategory;
        const matchesText =
          !q ||
          (prod.name || "").toLowerCase().includes(q) ||
          (prod.description || "").toLowerCase().includes(q) ||
          (prod.category_name || "").toLowerCase().includes(q) ||
          (prod.badge || "").toLowerCase().includes(q);
        return matchesCat && matchesText;
      })
    );

    if (els.catalogCount) {
      const total = state.products.length;
      els.catalogCount.innerHTML =
        filtered.length === total
          ? `<strong>${total}</strong> productos disponibles`
          : `Mostrando <strong>${filtered.length}</strong> de ${total} productos`;
    }

    if (filtered.length === 0) {
      els.catalogGrid.innerHTML = `
        <div class="catalog-empty">
          <h3>No encontramos productos con ese filtro</h3>
          <p>Prueba otra palabra clave, selecciona "Todos" o cotiza tu idea personalizada más abajo.</p>
        </div>
      `;
      return;
    }

    els.catalogGrid.innerHTML = filtered
      .map((prod, idx) => {
        const imgSrc = DS.resolveAssetUrl(prod.image_url);
        const photoCount = Array.isArray(prod.gallery) ? prod.gallery.length : 1;
        const loadingAttr = idx < 4 ? "eager" : "lazy";
        const priorityAttr = idx < 2 ? 'fetchpriority="high"' : "";

        return `
          <article class="product-card" tabindex="0" role="button" data-product-id="${escapeHtml(prod.id)}" aria-label="Ver detalles de ${escapeHtml(prod.name)}, ${escapeHtml(DS.formatCOP(prod.price_cop))}">
            <div class="product-thumb-wrap">
              <img
                src="${escapeHtml(imgSrc)}"
                alt="${escapeHtml(prod.name)}"
                class="product-thumb"
                width="1440"
                height="1440"
                loading="${loadingAttr}"
                decoding="async"
                ${priorityAttr}
              />
              ${
                photoCount > 1
                  ? `<span class="product-photo-count" aria-label="${photoCount} fotos">
                       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                         <rect x="3" y="5" width="18" height="14" rx="2" />
                         <circle cx="8.5" cy="10.5" r="1.5" />
                         <polyline points="21 15 16 10 5 19" />
                       </svg>
                       ${photoCount}
                     </span>`
                  : ""
              }
            </div>
            <div class="product-body">
              <span class="product-category-label">${escapeHtml(prod.category_name)}</span>
              <h3 class="product-name">${escapeHtml(prod.name)}</h3>
              <span class="product-price">${escapeHtml(DS.formatCOP(prod.price_cop))}</span>
            </div>
          </article>
        `;
      })
      .join("");

    els.catalogGrid.querySelectorAll(".product-thumb").forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add("is-loaded");
      } else {
        const markLoaded = () => img.classList.add("is-loaded");
        img.addEventListener("load", markLoaded, { once: true });
        img.addEventListener("error", markLoaded, { once: true });
      }
    });

    els.catalogGrid.querySelectorAll(".product-card").forEach((card) => {
      const open = () => {
        const product = state.products.find((p) => p.id === card.dataset.productId);
        if (product) openProductModal(product);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ---- Modal de producto con galería + selector de color y tamaño ----
  function updateModalWhatsAppLink() {
    const product = state.activeModalProduct;
    if (!product) return;

    const priceText = DS.formatCOP(product.price_cop);
    const introLine =
      product.price_cop > 0
        ? `Hola JuliFor3D! Me interesa pedir "${product.name}" (${priceText}).`
        : `Hola JuliFor3D! Me interesa cotizar "${product.name}".`;
    const parts = [introLine];

    if (state.modalSelectedColors.length > 0) {
      parts.push(`Colores elegidos: ${state.modalSelectedColors.join(", ")}.`);
    } else {
      parts.push("Colores: como en la foto.");
    }

    if (state.modalSelectedSize === "personalizado") {
      parts.push("Quisiera cambiar el tamaño (sé que el precio puede variar según el tamaño).");
    } else {
      parts.push("Tamaño: estándar.");
    }

    parts.push("¿Cómo coordinamos el pedido en Bogotá?");
    els.modalWhatsappBtn.href = DS.buildWhatsAppUrl(parts.join(" "));
  }

  function renderModalColorChips() {
    if (!els.modalColorChips || !COLORS.length) return;

    els.modalColorChips.innerHTML = COLORS.map((c) => {
      const isSelected = state.modalSelectedColors.includes(c.name);
      return `
        <button
          type="button"
          class="color-chip ${isSelected ? "selected" : ""}"
          data-modal-color="${escapeHtml(c.name)}"
          aria-pressed="${isSelected}"
          title="${escapeHtml(c.name)} (${escapeHtml(c.material)})"
        >
          <span class="chip-dot ${c.silk ? "silk" : ""}" style="background-color: ${escapeHtml(c.hex)};"></span>
          <span>${escapeHtml(c.name)}</span>
        </button>
      `;
    }).join("");

    if (els.modalSelectedColorsLabel) {
      els.modalSelectedColorsLabel.textContent =
        state.modalSelectedColors.length > 0
          ? state.modalSelectedColors.join(", ")
          : "Colores de la foto";
    }

    els.modalColorChips.querySelectorAll(".color-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.modalColor;
        const idx = state.modalSelectedColors.indexOf(name);
        if (idx >= 0) {
          state.modalSelectedColors.splice(idx, 1);
        } else {
          state.modalSelectedColors.push(name);
        }
        renderModalColorChips();
        updateModalWhatsAppLink();
      });
    });
  }

  function renderModalGallerySlide(index) {
    const total = state.modalGallery.length;
    if (!total) return;

    state.modalIndex = ((index % total) + total) % total;
    const currentUrl = state.modalGallery[state.modalIndex];

    els.modalProductImg.style.opacity = "0.5";
    els.modalProductImg.src = currentUrl;
    requestAnimationFrame(() => {
      els.modalProductImg.style.opacity = "1";
    });

    if (els.galleryCounter) {
      els.galleryCounter.textContent = `${state.modalIndex + 1} / ${total}`;
    }

    if (els.modalThumbs) {
      els.modalThumbs.querySelectorAll(".modal-thumb-btn").forEach((btn, idx) => {
        btn.classList.toggle("active", idx === state.modalIndex);
        if (idx === state.modalIndex) {
          btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      });
    }
  }

  function preloadGalleryImages(urls) {
    urls.forEach((url) => {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
    });
  }

  function openProductModal(product) {
    state.activeModalProduct = product;
    state.modalSelectedColors = [];
    state.modalSelectedSize = "estandar";

    const priceText = DS.formatCOP(product.price_cop);
    const rawGallery =
      Array.isArray(product.gallery) && product.gallery.length > 0
        ? product.gallery
        : [product.image_url];

    state.modalGallery = rawGallery.map((url) => DS.resolveAssetUrl(url));
    state.modalIndex = 0;

    els.modalProductImg.alt = product.name || "Producto JuliFor3D";
    els.modalProductCat.textContent = product.category_name || "Catálogo";
    els.modalProductTitle.textContent = product.name || "";
    els.modalProductPrice.textContent = priceText;
    els.modalProductDesc.textContent =
      product.description || "Producto fabricado con impresión 3D multicolor en Bogotá.";

    const hasMultiple = state.modalGallery.length > 1;
    els.galleryPrevBtn.classList.toggle("hidden", !hasMultiple);
    els.galleryNextBtn.classList.toggle("hidden", !hasMultiple);
    els.galleryCounter.classList.toggle("hidden", !hasMultiple);
    els.modalThumbs.classList.toggle("hidden", !hasMultiple);

    if (hasMultiple) {
      els.modalThumbs.innerHTML = state.modalGallery
        .map(
          (url, idx) => `
            <button
              type="button"
              class="modal-thumb-btn ${idx === 0 ? "active" : ""}"
              data-thumb-index="${idx}"
              aria-label="Ver foto ${idx + 1} de ${escapeHtml(product.name)}"
            >
              <img src="${escapeHtml(url)}" alt="Miniatura ${idx + 1}" width="56" height="56" loading="lazy" decoding="async" />
            </button>
          `
        )
        .join("");

      els.modalThumbs.querySelectorAll(".modal-thumb-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          renderModalGallerySlide(Number(btn.dataset.thumbIndex));
        });
      });

      preloadGalleryImages(state.modalGallery.slice(1));
    } else {
      els.modalThumbs.innerHTML = "";
    }

    if (els.modalSizeOptions) {
      els.modalSizeOptions.querySelectorAll(".size-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.size === "estandar");
      });
    }

    renderModalGallerySlide(0);
    renderModalColorChips();
    updateModalWhatsAppLink();

    state.lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    els.productModal.classList.add("open");
    els.productModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.productModal.querySelector(".modal-dialog").scrollTop = 0;
    els.modalCloseBtn.focus();
  }

  function closeProductModal() {
    els.productModal.classList.remove("open");
    els.productModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.activeModalProduct = null;
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  function initModal() {
    els.modalCloseBtn.addEventListener("click", closeProductModal);
    els.productModal.addEventListener("click", (e) => {
      if (e.target === els.productModal) closeProductModal();
    });

    els.galleryPrevBtn.addEventListener("click", () =>
      renderModalGallerySlide(state.modalIndex - 1)
    );
    els.galleryNextBtn.addEventListener("click", () =>
      renderModalGallerySlide(state.modalIndex + 1)
    );

    if (els.modalSizeOptions) {
      els.modalSizeOptions.querySelectorAll(".size-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.modalSelectedSize = btn.dataset.size;
          els.modalSizeOptions.querySelectorAll(".size-pill").forEach((b) => {
            b.classList.toggle("active", b.dataset.size === state.modalSelectedSize);
          });
          updateModalWhatsAppLink();
        });
      });
    }

    // Soporte swipe táctil con velocidad (Emil Kowalski momentum threshold)
    let touchStartX = 0;
    let touchStartTime = 0;
    const stage = els.modalProductImg.parentElement;
    if (stage) {
      stage.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
          touchStartTime = Date.now();
        },
        { passive: true }
      );
      stage.addEventListener(
        "touchend",
        (e) => {
          if (state.modalGallery.length <= 1) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dt = Math.max(1, Date.now() - touchStartTime);
          const velocity = Math.abs(dx) / dt;
          if (Math.abs(dx) >= 40 || (Math.abs(dx) >= 18 && velocity > 0.11)) {
            renderModalGallerySlide(state.modalIndex + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );
    }

    document.addEventListener("keydown", (e) => {
      if (!els.productModal.classList.contains("open")) return;
      if (e.key === "Escape") {
        closeProductModal();
      } else if (e.key === "ArrowLeft" && state.modalGallery.length > 1) {
        renderModalGallerySlide(state.modalIndex - 1);
      } else if (e.key === "ArrowRight" && state.modalGallery.length > 1) {
        renderModalGallerySlide(state.modalIndex + 1);
      }
    });
  }

  // ---- Formulario Mi Idea ----
  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function validateReferenceFile(file) {
    if (!file) return null;
    const maxBytes = 25 * 1024 * 1024;
    if (file.size > maxBytes) {
      return "El archivo supera el tamaño máximo permitido de 25 MB.";
    }
    const ext = "." + (file.name.split(".").pop() || "").toLowerCase();
    const isImage = file.type && file.type.startsWith("image/");
    const allowedExts = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".pdf", ".stl"];
    if (!isImage && !allowedExts.includes(ext)) {
      return "Formato no soportado. Sube una imagen, un PDF o un archivo .STL.";
    }
    return null;
  }

  function setSelectedFile(file) {
    if (!file) {
      state.selectedFile = null;
      els.ideaFile.value = "";
      els.fileSelectedPill.classList.add("hidden");
      els.fileSelectedName.textContent = "";
      return;
    }

    const errMsg = validateReferenceFile(file);
    if (errMsg) {
      showToast(errMsg, "error");
      setSelectedFile(null);
      return;
    }

    state.selectedFile = file;
    els.fileSelectedName.textContent = `${file.name} (${formatBytes(file.size)})`;
    els.fileSelectedPill.classList.remove("hidden");
  }

  function showFormFeedback(htmlMessage, type) {
    els.ideaFeedback.innerHTML = htmlMessage;
    els.ideaFeedback.className = `form-feedback show ${type}`;
  }

  function initIdeaForm() {
    els.ideaFile.addEventListener("change", () => {
      const file = els.ideaFile.files && els.ideaFile.files[0];
      setSelectedFile(file || null);
    });

    els.fileClearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setSelectedFile(null);
    });

    ["dragenter", "dragover"].forEach((evt) => {
      els.fileDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        els.fileDropzone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach((evt) => {
      els.fileDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        els.fileDropzone.classList.remove("dragover");
      });
    });

    els.fileDropzone.addEventListener("drop", (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) setSelectedFile(file);
    });

    els.ideaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      els.ideaFeedback.className = "form-feedback";

      const fd = new FormData(els.ideaForm);
      const client_name = String(fd.get("client_name") || "").trim();
      const contact = String(fd.get("contact") || "").trim();
      const description = String(fd.get("description") || "").trim();
      const approx_size = String(fd.get("approx_size") || "").trim();
      const colors = String(fd.get("colors") || "").trim();
      const is_multicolor = Boolean(els.ideaMulticolor && els.ideaMulticolor.checked);
      const fileName = state.selectedFile ? state.selectedFile.name : "";

      if (!client_name || !contact || !description) {
        showFormFeedback(
          "Completa los campos obligatorios: <strong>Nombre</strong>, <strong>WhatsApp o correo</strong> y <strong>Descripción de la idea</strong>.",
          "error"
        );
        return;
      }

      els.ideaSubmitBtn.disabled = true;
      els.ideaSubmitBtn.textContent = "Preparando solicitud...";

      try {
        const result = await DS.submitIdea(
          {
            client_name,
            contact,
            description,
            approx_size,
            colors,
            is_multicolor
          },
          state.selectedFile
        );

        const waLines = [
          "Hola JuliFor3D! Quiero cotizar esta idea 3D en Bogotá:",
          `• Nombre: ${client_name}`,
          `• Contacto: ${contact}`,
          `• Idea: ${description}`,
          `• Tamaño aproximado: ${approx_size || "Por definir"}`,
          `• Colores: ${colors || "Por definir"} (${is_multicolor ? "Multicolor" : "Un color"})`
        ];
        if (fileName) {
          waLines.push(`• Archivo de referencia: ${fileName} (te lo envío por aquí)`);
        }
        const waLink = DS.buildWhatsAppUrl(waLines.join("\n"));

        const headline = result.live
          ? `<strong>Recibimos tu idea, ${escapeHtml(client_name)}.</strong> Pronto te contactaremos para cotizar tu proyecto.`
          : `<strong>Tu solicitud está lista, ${escapeHtml(client_name)}.</strong> Toca abajo para enviarla por WhatsApp y recibir tu cotización${fileName ? " (recuerda adjuntar tu archivo en el chat)" : ""}.`;

        showFormFeedback(
          `${headline}
           <div style="margin-top:12px;">
             <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
               ${result.live ? "Seguir por WhatsApp" : "Enviar solicitud por WhatsApp"}
             </a>
           </div>`,
          "success"
        );

        showToast("Solicitud lista para cotizar", "success");
        els.ideaForm.reset();
        state.ideaSelectedColors = [];
        renderIdeaColorChips();
        setSelectedFile(null);
      } catch (err) {
        console.error("Error enviando idea:", err);
        showFormFeedback(
          `Ocurrió un problema al enviar tu solicitud: ${escapeHtml(err.message || "Intenta nuevamente o escríbenos por WhatsApp.")}`,
          "error"
        );
      } finally {
        els.ideaSubmitBtn.disabled = false;
        els.ideaSubmitBtn.textContent = "Enviar idea para cotizar";
      }
    });
  }

  // ---- Inicialización ----
  function init() {
    initNavbar();
    initHeroShowcase();
    renderColorsShowcase();
    renderIdeaColorChips();
    initModal();
    initIdeaForm();

    if (els.catalogSearch) {
      els.catalogSearch.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderCatalog();
      });
    }

    if (els.catalogSort) {
      els.catalogSort.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderCatalog();
      });
    }

    loadCatalog();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
