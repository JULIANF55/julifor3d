/**
 * JuliFor3D - Capa de datos unificada (Catálogo real local + Supabase en vivo)
 * -------------------------------------------------------------------------
 * Si `SUPABASE_URL` y `SUPABASE_ANON_KEY` están configurados en `config.js`,
 * las operaciones se sincronizan en vivo con Supabase (Database, Storage y Auth).
 * Mientras no se conecte Supabase, el catálogo oficial real de JuliFor3D
 * funciona al 100% desde los archivos del proyecto con gestión local.
 */

(function () {
  const cfg = window.JULIFOR_CONFIG || {};

  const STORAGE_KEYS = {
    CATEGORIES: "julifor3d_catalog_categories_v2",
    PRODUCTS: "julifor3d_catalog_products_v2",
    IDEAS: "julifor3d_catalog_ideas_v2",
    LOCAL_ADMIN: "julifor3d_local_admin_session_v2"
  };

  const DEFAULT_CATEGORIES = [
    { id: "cat-figuras", name: "Figuras", slug: "figuras", created_at: "2026-03-01T12:00:00Z" },
    { id: "cat-clickers", name: "Clickers", slug: "clickers", created_at: "2026-03-01T12:01:00Z" },
    { id: "cat-llaveros", name: "Llaveros", slug: "llaveros", created_at: "2026-03-01T12:02:00Z" },
    { id: "cat-decoracion", name: "Decoración", slug: "decoracion", created_at: "2026-03-01T12:03:00Z" },
    { id: "cat-accesorios", name: "Accesorios", slug: "accesorios", created_at: "2026-03-01T12:04:00Z" }
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: "prod-pokeball",
      name: "Pokéball Funcional Coleccionable",
      description:
        "Pokéball impresa en 3D multicolor (rojo, blanco y negro) con mecanismo funcional de bisagra y botón frontal que permite abrirla y cerrarla. Incluye base negra de exhibición, perfecta para coleccionistas, decoración de setup o como estuche sorpresa.",
      price_cop: 40000,
      category_id: "cat-figuras",
      category_name: "Figuras",
      badge: "Destacado",
      image_url: "productos/Pokeball/Portada.jpeg",
      gallery: [
        "productos/Pokeball/Portada.jpeg",
        "productos/Pokeball/Gemini_Generated_Image_lpt4wmlpt4wmlpt4.jpeg",
        "productos/Pokeball/Gemini_Generated_Image_lpt4wmlpt4wmlpt4 (1).jpeg",
        "productos/Pokeball/Gemini_Generated_Image_lpt4wmlpt4wmlpt4 (2).jpeg",
        "productos/Pokeball/Gemini_Generated_Image_lpt4wmlpt4wmlpt4 (3).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 1,
      created_at: "2026-03-10T15:00:00Z"
    },
    {
      id: "prod-grogu-clicker",
      name: "Grogu Clicker Antiestrés",
      description:
        "Fidget clicker de Grogu en su cápsula flotante impreso en 3D multicolor (verde, marrón, gris y detalles rosas en las orejas). Incorpora switch mecánico con sonido y sensación táctil súper satisfactoria para aliviar el estrés en el escritorio.",
      price_cop: 22000,
      category_id: "cat-clickers",
      category_name: "Clickers",
      badge: "Click táctil",
      image_url: "productos/Grogu clicker/portada.jpeg",
      gallery: [
        "productos/Grogu clicker/portada.jpeg",
        "productos/Grogu clicker/Gemini_Generated_Image_8lepss8lepss8lep (1).jpeg",
        "productos/Grogu clicker/Gemini_Generated_Image_8lepss8lepss8lep (2).jpeg",
        "productos/Grogu clicker/Gemini_Generated_Image_8lepss8lepss8lep (3).jpeg",
        "productos/Grogu clicker/Gemini_Generated_Image_8lepss8lepss8lep (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 2,
      created_at: "2026-03-10T14:55:00Z"
    },
    {
      id: "prod-dragon-articulado",
      name: "Dragón Articulado Multicolor",
      description:
        "Dragón flexible articulado impreso en 3D de una sola pieza con textura de escamas, cuernos, garras móviles y acabado bicolor verde y blanco. Ideal como figura decorativa, fidget de escritorio o regalo original.",
      price_cop: 20000,
      category_id: "cat-figuras",
      category_name: "Figuras",
      badge: "Articulado",
      image_url: "productos/Dragon articulado/portada.jpeg",
      gallery: [
        "productos/Dragon articulado/portada.jpeg",
        "productos/Dragon articulado/Gemini_Generated_Image_9hvg69hvg69hvg69 (1).jpeg",
        "productos/Dragon articulado/Gemini_Generated_Image_9hvg69hvg69hvg69 (2).jpeg",
        "productos/Dragon articulado/Gemini_Generated_Image_9hvg69hvg69hvg69 (3).jpeg",
        "productos/Dragon articulado/Gemini_Generated_Image_9hvg69hvg69hvg69 (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 3,
      created_at: "2026-03-10T14:50:00Z"
    },
    {
      id: "prod-luffy-pared",
      name: "Cuadro Silueta Luffy para Pared",
      description:
        "Arte decorativo circular para pared con la silueta detallada de Monkey D. Luffy (One Piece) en negro mate. Ultraliviano y fácil de instalar con cinta doble faz o clavo pequeño; le da un toque único a cualquier habitación o setup gamer.",
      price_cop: 15000,
      category_id: "cat-decoracion",
      category_name: "Decoración",
      badge: "Anime",
      image_url: "productos/Luffy pared/portada.jpeg",
      gallery: [
        "productos/Luffy pared/portada.jpeg",
        "productos/Luffy pared/Gemini_Generated_Image_qp75a4qp75a4qp75 (1).jpeg",
        "productos/Luffy pared/Gemini_Generated_Image_qp75a4qp75a4qp75 (2).jpeg",
        "productos/Luffy pared/Gemini_Generated_Image_qp75a4qp75a4qp75 (3).jpeg",
        "productos/Luffy pared/Gemini_Generated_Image_qp75a4qp75a4qp75 (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 4,
      created_at: "2026-03-10T14:45:00Z"
    },
    {
      id: "prod-oso-polar",
      name: "Oso Polar Efecto Tejido 3D",
      description:
        "Tierna figura de oso polar blanco impresa en 3D con textura hiperdetallada estilo amigurumi/tejido y ojos y nariz negros en contraste. Resistente, liviana y perfecta para decorar repisas, escritorios o regalar.",
      price_cop: 15000,
      category_id: "cat-figuras",
      category_name: "Figuras",
      badge: "Efecto tejido",
      image_url: "productos/Oso polar/portada.jpeg",
      gallery: [
        "productos/Oso polar/portada.jpeg",
        "productos/Oso polar/Gemini_Generated_Image_und3e8und3e8und3 (1).jpeg",
        "productos/Oso polar/Gemini_Generated_Image_und3e8und3e8und3 (2).jpeg",
        "productos/Oso polar/Gemini_Generated_Image_und3e8und3e8und3 (3).jpeg",
        "productos/Oso polar/Gemini_Generated_Image_und3e8und3e8und3 (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 5,
      created_at: "2026-03-10T14:40:00Z"
    },
    {
      id: "prod-ajolote",
      name: "Ajolote con Corazón Multicolor",
      description:
        "Adorable figura de ajolote sosteniendo un corazón rojo, impresa en 3D multicolor de alta precisión (cuerpo verde, branquias azules y ojos negros). Un detalle tierno y original para regalar o coleccionar.",
      price_cop: 11000,
      category_id: "cat-figuras",
      category_name: "Figuras",
      badge: "Multicolor",
      image_url: "productos/Ajolote/portada.jpeg",
      gallery: [
        "productos/Ajolote/portada.jpeg",
        "productos/Ajolote/Gemini_Generated_Image_3mfpoc3mfpoc3mfp (1).jpeg",
        "productos/Ajolote/Gemini_Generated_Image_3mfpoc3mfpoc3mfp (2).jpeg",
        "productos/Ajolote/Gemini_Generated_Image_3mfpoc3mfpoc3mfp (3).jpeg",
        "productos/Ajolote/Gemini_Generated_Image_3mfpoc3mfpoc3mfp (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 6,
      created_at: "2026-03-10T14:35:00Z"
    },
    {
      id: "prod-conejo",
      name: "Conejo Efecto Tejido 3D",
      description:
        "Figura de conejito gris con orejas caídas, textura tipo crochet/tejido impresa en 3D, ojitos negros brillantes y naricita rosada. Acabado único que combina la calidez del tejido con la durabilidad del PLA.",
      price_cop: 11000,
      category_id: "cat-figuras",
      category_name: "Figuras",
      badge: "Efecto tejido",
      image_url: "productos/Conejo/portada.jpeg",
      gallery: [
        "productos/Conejo/portada.jpeg",
        "productos/Conejo/Gemini_Generated_Image_ve4pb5ve4pb5ve4p (1).jpeg",
        "productos/Conejo/Gemini_Generated_Image_ve4pb5ve4pb5ve4p (2).jpeg",
        "productos/Conejo/Gemini_Generated_Image_ve4pb5ve4pb5ve4p (3).jpeg",
        "productos/Conejo/Gemini_Generated_Image_ve4pb5ve4pb5ve4p (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 7,
      created_at: "2026-03-10T14:30:00Z"
    },
    {
      id: "prod-hongo-clicker",
      name: "Hongo Clicker Llavero",
      description:
        "Llavero fidget clicker inspirado en el clásico hongo gamer rojo y blanco con ojitos negros. Incluye switch mecánico táctil en su interior y cadena con argolla metálica resistente para llevarlo en tus llaves o morral.",
      price_cop: 11000,
      category_id: "cat-clickers",
      category_name: "Clickers",
      badge: "Llavero clicker",
      image_url: "productos/Hongo clicker/portada.jpeg",
      gallery: [
        "productos/Hongo clicker/portada.jpeg",
        "productos/Hongo clicker/Gemini_Generated_Image_wr7cpdwr7cpdwr7c (1).jpeg",
        "productos/Hongo clicker/Gemini_Generated_Image_wr7cpdwr7cpdwr7c (2).jpeg",
        "productos/Hongo clicker/Gemini_Generated_Image_wr7cpdwr7cpdwr7c (3).jpeg",
        "productos/Hongo clicker/Gemini_Generated_Image_wr7cpdwr7cpdwr7c (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 8,
      created_at: "2026-03-10T14:25:00Z"
    },
    {
      id: "prod-tecla-gengar",
      name: "Tecla Gengar (Keycap Mecánico)",
      description:
        "Keycap artesanal de Gengar impreso en 3D multicolor (morado, ojos rojos y sonrisa blanca) compatible con teclados mecánicos con switches tipo MX. Dale personalidad única a tu tecla Escape o tu setup gamer.",
      price_cop: 10000,
      category_id: "cat-accesorios",
      category_name: "Accesorios",
      badge: "Setup gamer",
      image_url: "productos/Tecla Gengar/portada.jpeg",
      gallery: [
        "productos/Tecla Gengar/portada.jpeg",
        "productos/Tecla Gengar/Gemini_Generated_Image_xhuc40xhuc40xhuc.jpeg",
        "productos/Tecla Gengar/Gemini_Generated_Image_xhuc40xhuc40xhuc (1).jpeg",
        "productos/Tecla Gengar/Gemini_Generated_Image_xhuc40xhuc40xhuc (2).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 9,
      created_at: "2026-03-10T14:20:00Z"
    },
    {
      id: "prod-cactus-clicker",
      name: "Cactus Clicker Antiestrés",
      description:
        "Mini cactus verde en maceta negra con mecanismo clicker mecánico en su interior. Presiona el cactus para disfrutar un clic relajante mientras trabajas o estudias, y decora tu escritorio al mismo tiempo.",
      price_cop: 8000,
      category_id: "cat-clickers",
      category_name: "Clickers",
      badge: "Click táctil",
      image_url: "productos/Captus clicker/portada.jpeg",
      gallery: [
        "productos/Captus clicker/portada.jpeg",
        "productos/Captus clicker/Gemini_Generated_Image_jpbiuzjpbiuzjpbi (1).jpeg",
        "productos/Captus clicker/Gemini_Generated_Image_jpbiuzjpbiuzjpbi (2).jpeg",
        "productos/Captus clicker/Gemini_Generated_Image_jpbiuzjpbiuzjpbi (3).jpeg",
        "productos/Captus clicker/Gemini_Generated_Image_jpbiuzjpbiuzjpbi (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 10,
      created_at: "2026-03-10T14:15:00Z"
    },
    {
      id: "prod-llavero-iloveyou",
      name: 'Llavero "I Love You" Multicolor',
      description:
        "Llavero en relieve multicolor con base morada, letras crema y corazón rosado. Liviano, resistente y pensado como detalle especial para parejas, aniversarios o fechas especiales. También disponible en otros colores bajo pedido.",
      price_cop: 8000,
      category_id: "cat-llaveros",
      category_name: "Llaveros",
      badge: "Regalo",
      image_url: "productos/Llavero i love you/portada.jpeg",
      gallery: [
        "productos/Llavero i love you/portada.jpeg",
        "productos/Llavero i love you/Gemini_Generated_Image_197ttp197ttp197t (1).jpeg",
        "productos/Llavero i love you/Gemini_Generated_Image_197ttp197ttp197t (2).jpeg",
        "productos/Llavero i love you/Gemini_Generated_Image_197ttp197ttp197t (3).jpeg",
        "productos/Llavero i love you/Gemini_Generated_Image_197ttp197ttp197t (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 11,
      created_at: "2026-03-10T14:10:00Z"
    },
    {
      id: "prod-eevee",
      name: "Mini Figura Eevee Multicolor",
      description:
        "Mini figura coleccionable de Eevee impresa en 3D multicolor (café, cuello y punta de cola crema, orejas y ojos con brillo). Compacta y llena de detalle, ideal para fans de Pokémon y escritorios.",
      price_cop: 7000,
      category_id: "cat-figuras",
      category_name: "Figuras",
      badge: "Multicolor",
      image_url: "productos/Eevee/portada.jpeg",
      gallery: [
        "productos/Eevee/portada.jpeg",
        "productos/Eevee/Gemini_Generated_Image_26ew9p26ew9p26ew (1).jpeg",
        "productos/Eevee/Gemini_Generated_Image_26ew9p26ew9p26ew (2).jpeg",
        "productos/Eevee/Gemini_Generated_Image_26ew9p26ew9p26ew (3).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 12,
      created_at: "2026-03-10T14:05:00Z"
    },
    {
      id: "prod-cerdito",
      name: "Llavero Cerdito Efecto Tejido",
      description:
        "Llavero de cerdito rosado impreso en 3D con textura estilo amigurumi/tejido, ojitos negros y cadena con argolla metálica. Súper tierno, liviano y resistente para tus llaves, bolso o morral.",
      price_cop: 7000,
      category_id: "cat-llaveros",
      category_name: "Llaveros",
      badge: "Efecto tejido",
      image_url: "productos/Cerdito/portada.jpeg",
      gallery: [
        "productos/Cerdito/portada.jpeg",
        "productos/Cerdito/Gemini_Generated_Image_iadfp0iadfp0iadf (1).jpeg",
        "productos/Cerdito/Gemini_Generated_Image_iadfp0iadfp0iadf (2).jpeg",
        "productos/Cerdito/Gemini_Generated_Image_iadfp0iadfp0iadf (3).jpeg",
        "productos/Cerdito/Gemini_Generated_Image_iadfp0iadfp0iadf (4).jpeg"
      ],
      image_path: null,
      active: true,
      featured_order: 13,
      created_at: "2026-03-10T14:00:00Z"
    }
  ];

  const DEFAULT_IDEAS = [];

  // Determinar si Supabase está configurado
  const isLiveMode = Boolean(
    cfg.SUPABASE_URL &&
      cfg.SUPABASE_URL.trim() !== "" &&
      cfg.SUPABASE_ANON_KEY &&
      cfg.SUPABASE_ANON_KEY.trim() !== "" &&
      window.supabase &&
      typeof window.supabase.createClient === "function"
  );

  let supabaseClient = null;
  if (isLiveMode) {
    supabaseClient = window.supabase.createClient(
      cfg.SUPABASE_URL.trim(),
      cfg.SUPABASE_ANON_KEY.trim()
    );
  }

  // Utilidades internas
  function slugify(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function sanitizeFilename(name) {
    const parts = String(name || "archivo").split(".");
    const ext = parts.length > 1 ? "." + parts.pop().toLowerCase().replace(/[^a-z0-9]/g, "") : "";
    const base = slugify(parts.join(".")) || "archivo";
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${base}${ext}`;
  }

  function generateId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function readLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
      }
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeLocal(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (err) {
      console.warn("No se pudo guardar en localStorage:", err);
    }
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("No se pudo leer el archivo seleccionado."));
      reader.readAsDataURL(file);
    });
  }

  function formatCOP(value) {
    const num = Number(value) || 0;
    return "$" + num.toLocaleString("es-CO") + " COP";
  }

  function buildWhatsAppUrl(message) {
    const phone = cfg.WHATSAPP_NUMBER || "573506574615";
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function formatDate(isoString) {
    if (!isoString) return "";
    try {
      return new Intl.DateTimeFormat("es-CO", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(isoString));
    } catch {
      return isoString;
    }
  }

  function resolveAssetUrl(url) {
    if (!url) return "assets/logo.jpeg";
    if (/^(https?:|data:|blob:)/i.test(url)) return url;
    return encodeURI(url);
  }

  // Enriquecer productos con nombre de categoría y galería normalizada
  function normalizeProducts(products, categories) {
    const map = new Map(categories.map((c) => [c.id, c.name]));
    return products.map((p) => {
      const primary = p.image_url || "assets/logo.jpeg";
      const rawGallery =
        Array.isArray(p.gallery) && p.gallery.length > 0
          ? p.gallery
          : Array.isArray(p.gallery_urls) && p.gallery_urls.length > 0
          ? p.gallery_urls
          : [primary];

      return {
        ...p,
        image_url: primary,
        gallery: rawGallery,
        category_name:
          (p.categories && p.categories.name) ||
          map.get(p.category_id) ||
          p.category_name ||
          "Sin categoría"
      };
    });
  }

  // =========================================================================
  // API PÚBLICA Y ADMINISTRATIVA
  // =========================================================================

  const DataService = {
    isLiveMode,
    config: cfg,
    formatCOP,
    formatDate,
    buildWhatsAppUrl,
    resolveAssetUrl,
    slugify,

    // ---- AUTENTICACIÓN ----
    async getSession() {
      if (isLiveMode) {
        const { data, error } = await supabaseClient.auth.getSession();
        if (error) throw error;
        return data.session;
      }
      const localSession = localStorage.getItem(STORAGE_KEYS.LOCAL_ADMIN);
      return localSession ? JSON.parse(localSession) : null;
    },

    async signIn(email, password) {
      if (isLiveMode) {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
          email: email.trim(),
          password
        });
        if (error) throw error;
        return data.session;
      }
      const session = {
        user: { email: email ? email.trim() : "admin@julifor3d.web.app" },
        isLocal: true
      };
      localStorage.setItem(STORAGE_KEYS.LOCAL_ADMIN, JSON.stringify(session));
      return session;
    },

    async signOut() {
      if (isLiveMode) {
        const { error } = await supabaseClient.auth.signOut();
        if (error) throw error;
        return;
      }
      localStorage.removeItem(STORAGE_KEYS.LOCAL_ADMIN);
    },

    onAuthStateChange(callback) {
      if (isLiveMode) {
        return supabaseClient.auth.onAuthStateChange((_event, session) => {
          callback(session);
        });
      }
      return { data: { subscription: { unsubscribe() {} } } };
    },

    // ---- CATEGORÍAS ----
    async getCategories() {
      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("categories")
          .select("*")
          .order("name", { ascending: true });
        if (error) throw error;
        return data || [];
      }
      return readLocal(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
    },

    async createCategory(name) {
      const cleanName = String(name || "").trim();
      if (!cleanName) throw new Error("Ingresa un nombre para la categoría.");
      const slug = slugify(cleanName);

      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("categories")
          .insert([{ name: cleanName, slug }])
          .select()
          .single();
        if (error) throw error;
        return data;
      }

      const categories = readLocal(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
      if (categories.some((c) => c.name.toLowerCase() === cleanName.toLowerCase())) {
        throw new Error("Ya existe una categoría con ese nombre.");
      }
      const created = {
        id: generateId("cat"),
        name: cleanName,
        slug,
        created_at: new Date().toISOString()
      };
      categories.push(created);
      writeLocal(STORAGE_KEYS.CATEGORIES, categories);
      return created;
    },

    async deleteCategory(id) {
      if (isLiveMode) {
        const { error } = await supabaseClient.from("categories").delete().eq("id", id);
        if (error) throw error;
        return true;
      }
      const categories = readLocal(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES).filter(
        (c) => c.id !== id
      );
      writeLocal(STORAGE_KEYS.CATEGORIES, categories);

      const products = readLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS).map((p) =>
        p.category_id === id ? { ...p, category_id: null, category_name: "Sin categoría" } : p
      );
      writeLocal(STORAGE_KEYS.PRODUCTS, products);
      return true;
    },

    // ---- PRODUCTOS ----
    async getPublicProducts() {
      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("products")
          .select("*, categories(id, name, slug)")
          .eq("active", true)
          .order("created_at", { ascending: false });
        if (error) throw error;
        const categories = await this.getCategories();
        return normalizeProducts(data || [], categories);
      }

      const categories = readLocal(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
      const products = readLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS).filter(
        (p) => p.active !== false
      );
      return normalizeProducts(products, categories);
    },

    async getAllProducts() {
      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("products")
          .select("*, categories(id, name, slug)")
          .order("created_at", { ascending: false });
        if (error) throw error;
        const categories = await this.getCategories();
        return normalizeProducts(data || [], categories);
      }

      const categories = readLocal(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
      const products = readLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
      return normalizeProducts(products, categories);
    },

    async uploadProductImage(file) {
      if (!file) return { image_url: null, image_path: null };

      if (isLiveMode) {
        const bucket = cfg.STORAGE_BUCKET_PRODUCTS || "productos";
        const filePath = sanitizeFilename(file.name);
        const { error: uploadError } = await supabaseClient.storage
          .from(bucket)
          .upload(filePath, file, { cacheControl: "3600", upsert: false });
        if (uploadError) throw uploadError;

        const { data: publicData } = supabaseClient.storage
          .from(bucket)
          .getPublicUrl(filePath);
        return {
          image_url: publicData.publicUrl,
          image_path: filePath
        };
      }

      if (file.size > 2 * 1024 * 1024) {
        throw new Error("En modo local la imagen debe pesar menos de 2 MB.");
      }
      const dataUrl = await fileToDataUrl(file);
      return {
        image_url: dataUrl,
        image_path: `local/${file.name}`
      };
    },

    async createProduct(payload, imageFile) {
      let imageInfo = {
        image_url: payload.image_url || "assets/logo.jpeg",
        image_path: payload.image_path || null
      };

      if (imageFile) {
        imageInfo = await this.uploadProductImage(imageFile);
      }

      const record = {
        name: String(payload.name || "").trim(),
        description: String(payload.description || "").trim(),
        price_cop: Math.max(0, parseInt(payload.price_cop, 10) || 0),
        category_id: payload.category_id || null,
        image_url: imageInfo.image_url,
        image_path: imageInfo.image_path,
        active: payload.active !== false
      };

      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("products")
          .insert([record])
          .select("*, categories(id, name, slug)")
          .single();
        if (error) throw error;
        return data;
      }

      const products = readLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
      const categories = readLocal(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
      const cat = categories.find((c) => c.id === record.category_id);
      const created = {
        ...record,
        gallery: [record.image_url],
        id: generateId("prod"),
        category_name: cat ? cat.name : "Sin categoría",
        created_at: new Date().toISOString()
      };
      products.unshift(created);
      writeLocal(STORAGE_KEYS.PRODUCTS, products);
      return created;
    },

    async updateProduct(id, payload, imageFile) {
      const updates = {
        name: String(payload.name || "").trim(),
        description: String(payload.description || "").trim(),
        price_cop: Math.max(0, parseInt(payload.price_cop, 10) || 0),
        category_id: payload.category_id || null,
        active: payload.active !== false
      };

      if (imageFile) {
        const uploaded = await this.uploadProductImage(imageFile);
        updates.image_url = uploaded.image_url;
        updates.image_path = uploaded.image_path;
      }

      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("products")
          .update(updates)
          .eq("id", id)
          .select("*, categories(id, name, slug)")
          .single();
        if (error) throw error;
        return data;
      }

      const products = readLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
      const categories = readLocal(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
      const cat = categories.find((c) => c.id === updates.category_id);

      const updatedList = products.map((p) => {
        if (p.id !== id) return p;
        const nextGallery = updates.image_url
          ? [updates.image_url, ...(Array.isArray(p.gallery) ? p.gallery.slice(1) : [])]
          : p.gallery;
        return {
          ...p,
          ...updates,
          gallery: nextGallery,
          category_name: cat ? cat.name : "Sin categoría",
          updated_at: new Date().toISOString()
        };
      });
      writeLocal(STORAGE_KEYS.PRODUCTS, updatedList);
      return updatedList.find((p) => p.id === id);
    },

    async toggleProductActive(id, active) {
      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("products")
          .update({ active: Boolean(active) })
          .eq("id", id)
          .select()
          .single();
        if (error) throw error;
        return data;
      }

      const products = readLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS).map((p) =>
        p.id === id ? { ...p, active: Boolean(active) } : p
      );
      writeLocal(STORAGE_KEYS.PRODUCTS, products);
      return products.find((p) => p.id === id);
    },

    async deleteProduct(id, imagePath) {
      if (isLiveMode) {
        const { error } = await supabaseClient.from("products").delete().eq("id", id);
        if (error) throw error;

        if (imagePath) {
          const bucket = cfg.STORAGE_BUCKET_PRODUCTS || "productos";
          await supabaseClient.storage.from(bucket).remove([imagePath]);
        }
        return true;
      }

      const products = readLocal(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS).filter(
        (p) => p.id !== id
      );
      writeLocal(STORAGE_KEYS.PRODUCTS, products);
      return true;
    },

    // ---- IDEAS DE CLIENTES ----
    async submitIdea(payload, file) {
      let fileMeta = {
        file_url: null,
        file_path: null,
        file_name: null
      };

      if (file) {
        if (isLiveMode) {
          const bucket = cfg.STORAGE_BUCKET_IDEAS || "ideas-clientes";
          const filePath = sanitizeFilename(file.name);
          const { error: uploadError } = await supabaseClient.storage
            .from(bucket)
            .upload(filePath, file, { cacheControl: "3600", upsert: false });
          if (uploadError) throw uploadError;

          fileMeta = {
            file_url: null,
            file_path: filePath,
            file_name: file.name
          };
        } else {
          let previewUrl = null;
          if (file.type && file.type.startsWith("image/") && file.size <= 1.5 * 1024 * 1024) {
            try {
              previewUrl = await fileToDataUrl(file);
            } catch {
              previewUrl = null;
            }
          }
          fileMeta = {
            file_url: previewUrl,
            file_path: null,
            file_name: file.name
          };
        }
      }

      const record = {
        client_name: String(payload.client_name || "").trim(),
        contact: String(payload.contact || "").trim(),
        description: String(payload.description || "").trim(),
        approx_size: String(payload.approx_size || "").trim(),
        colors: String(payload.colors || "").trim(),
        is_multicolor: Boolean(payload.is_multicolor),
        file_url: fileMeta.file_url,
        file_path: fileMeta.file_path,
        file_name: fileMeta.file_name,
        status: "nueva"
      };

      if (isLiveMode) {
        const { error } = await supabaseClient.from("ideas").insert([record]);
        if (error) throw error;
        return { ...record, live: true };
      }

      await new Promise((r) => setTimeout(r, 320));
      const ideas = readLocal(STORAGE_KEYS.IDEAS, DEFAULT_IDEAS);
      const created = {
        ...record,
        id: generateId("idea"),
        created_at: new Date().toISOString()
      };
      ideas.unshift(created);
      writeLocal(STORAGE_KEYS.IDEAS, ideas);
      return { ...created, live: false };
    },

    async getIdeas() {
      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("ideas")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        return data || [];
      }
      return readLocal(STORAGE_KEYS.IDEAS, DEFAULT_IDEAS);
    },

    async updateIdeaStatus(id, status) {
      const allowed = ["nueva", "cotizada", "en producción", "entregada"];
      if (!allowed.includes(status)) {
        throw new Error("Estado no válido.");
      }

      if (isLiveMode) {
        const { data, error } = await supabaseClient
          .from("ideas")
          .update({ status })
          .eq("id", id)
          .select()
          .single();
        if (error) throw error;
        return data;
      }

      const ideas = readLocal(STORAGE_KEYS.IDEAS, DEFAULT_IDEAS).map((item) =>
        item.id === id ? { ...item, status, updated_at: new Date().toISOString() } : item
      );
      writeLocal(STORAGE_KEYS.IDEAS, ideas);
      return ideas.find((i) => i.id === id);
    },

    async getIdeaFileUrl(idea) {
      if (!idea) return null;
      if (isLiveMode && idea.file_path) {
        const bucket = cfg.STORAGE_BUCKET_IDEAS || "ideas-clientes";
        const { data, error } = await supabaseClient.storage
          .from(bucket)
          .createSignedUrl(idea.file_path, 3600);
        if (error) throw error;
        return data.signedUrl;
      }
      return idea.file_url || null;
    }
  };

  window.JuliForData = DataService;
})();
