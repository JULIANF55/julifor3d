/**
 * JuliFor3D - Capa de datos unificada (Catálogo real optimizado + Supabase Auth/DB/Storage)
 * -------------------------------------------------------------------------
 * - Sitio público (julifor3d.web.app): catálogo real con imágenes optimizadas.
 * - Panel privado (julifor3d-panel.web.app): acceso exclusivo con Supabase Auth.
 */

(function () {
  const cfg = window.JULIFOR_CONFIG || {};

  const STORAGE_KEYS = {
    CATEGORIES: "julifor3d_catalog_categories_v3",
    PRODUCTS: "julifor3d_catalog_products_v3",
    IDEAS: "julifor3d_catalog_ideas_v3"
  };

  // Paleta oficial de 12 filamentos disponibles en JuliFor3D
  const AVAILABLE_COLORS = [
    { id: "verde-brillante", name: "Verde brillante", material: "PLA (Rapid PLA+)", hex: "#0ED45E", rgb: "14, 212, 94" },
    { id: "dorado", name: "Dorado", material: "PLA Silk", hex: "#EAB300", rgb: "234, 179, 0", silk: true },
    { id: "amarillo-brillante", name: "Amarillo brillante", material: "PLA (Rapid PLA+)", hex: "#F7E000", rgb: "247, 224, 0" },
    { id: "plateado", name: "Plateado", material: "PLA Silk", hex: "#BCC4C8", rgb: "188, 196, 200", silk: true },
    { id: "rojo-coral", name: "Rojo coral", material: "PLA (Rapid PLA+)", hex: "#F04C42", rgb: "240, 76, 66" },
    { id: "azul-cobalto", name: "Azul cobalto", material: "PETG", hex: "#0A52E2", rgb: "10, 82, 226" },
    { id: "cafe-calido", name: "Café cálido", material: "PLA", hex: "#945D41", rgb: "148, 93, 65" },
    { id: "negro", name: "Negro", material: "PLA", hex: "#1B1B1D", rgb: "27, 27, 29" },
    { id: "beige-crema", name: "Beige / Crema", material: "PLA", hex: "#E2D6BA", rgb: "226, 214, 186" },
    { id: "rosado-pastel", name: "Rosado pastel", material: "PLA", hex: "#F49AB1", rgb: "244, 154, 177" },
    { id: "morado", name: "Morado", material: "PLA", hex: "#6A48C5", rgb: "106, 72, 197" },
    { id: "blanco", name: "Blanco", material: "PLA", hex: "#FFFFFF", rgb: "255, 255, 255" }
  ];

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
      image_url: "assets/opt/productos/pokeball/thumb.jpg",
      gallery: [
        "assets/opt/productos/pokeball/1.jpg",
        "assets/opt/productos/pokeball/2.jpg",
        "assets/opt/productos/pokeball/3.jpg",
        "assets/opt/productos/pokeball/4.jpg",
        "assets/opt/productos/pokeball/5.jpg"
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
      image_url: "assets/opt/productos/grogu-clicker/thumb.jpg",
      gallery: [
        "assets/opt/productos/grogu-clicker/1.jpg",
        "assets/opt/productos/grogu-clicker/2.jpg",
        "assets/opt/productos/grogu-clicker/3.jpg",
        "assets/opt/productos/grogu-clicker/4.jpg",
        "assets/opt/productos/grogu-clicker/5.jpg"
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
      image_url: "assets/opt/productos/dragon-articulado/thumb.jpg",
      gallery: [
        "assets/opt/productos/dragon-articulado/1.jpg",
        "assets/opt/productos/dragon-articulado/2.jpg",
        "assets/opt/productos/dragon-articulado/3.jpg",
        "assets/opt/productos/dragon-articulado/4.jpg",
        "assets/opt/productos/dragon-articulado/5.jpg"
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
      image_url: "assets/opt/productos/luffy-pared/thumb.jpg",
      gallery: [
        "assets/opt/productos/luffy-pared/1.jpg",
        "assets/opt/productos/luffy-pared/2.jpg",
        "assets/opt/productos/luffy-pared/3.jpg",
        "assets/opt/productos/luffy-pared/4.jpg",
        "assets/opt/productos/luffy-pared/5.jpg"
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
      image_url: "assets/opt/productos/oso-polar/thumb.jpg",
      gallery: [
        "assets/opt/productos/oso-polar/1.jpg",
        "assets/opt/productos/oso-polar/2.jpg",
        "assets/opt/productos/oso-polar/3.jpg",
        "assets/opt/productos/oso-polar/4.jpg",
        "assets/opt/productos/oso-polar/5.jpg"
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
      image_url: "assets/opt/productos/ajolote/thumb.jpg",
      gallery: [
        "assets/opt/productos/ajolote/1.jpg",
        "assets/opt/productos/ajolote/2.jpg",
        "assets/opt/productos/ajolote/3.jpg",
        "assets/opt/productos/ajolote/4.jpg",
        "assets/opt/productos/ajolote/5.jpg"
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
      image_url: "assets/opt/productos/conejo/thumb.jpg",
      gallery: [
        "assets/opt/productos/conejo/1.jpg",
        "assets/opt/productos/conejo/2.jpg",
        "assets/opt/productos/conejo/3.jpg",
        "assets/opt/productos/conejo/4.jpg",
        "assets/opt/productos/conejo/5.jpg"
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
      image_url: "assets/opt/productos/hongo-clicker/thumb.jpg",
      gallery: [
        "assets/opt/productos/hongo-clicker/1.jpg",
        "assets/opt/productos/hongo-clicker/2.jpg",
        "assets/opt/productos/hongo-clicker/3.jpg",
        "assets/opt/productos/hongo-clicker/4.jpg",
        "assets/opt/productos/hongo-clicker/5.jpg"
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
      image_url: "assets/opt/productos/tecla-gengar/thumb.jpg",
      gallery: [
        "assets/opt/productos/tecla-gengar/1.jpg",
        "assets/opt/productos/tecla-gengar/2.jpg",
        "assets/opt/productos/tecla-gengar/3.jpg",
        "assets/opt/productos/tecla-gengar/4.jpg"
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
      image_url: "assets/opt/productos/cactus-clicker/thumb.jpg",
      gallery: [
        "assets/opt/productos/cactus-clicker/1.jpg",
        "assets/opt/productos/cactus-clicker/2.jpg",
        "assets/opt/productos/cactus-clicker/3.jpg",
        "assets/opt/productos/cactus-clicker/4.jpg",
        "assets/opt/productos/cactus-clicker/5.jpg"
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
      image_url: "assets/opt/productos/llavero-i-love-you/thumb.jpg",
      gallery: [
        "assets/opt/productos/llavero-i-love-you/1.jpg",
        "assets/opt/productos/llavero-i-love-you/2.jpg",
        "assets/opt/productos/llavero-i-love-you/3.jpg",
        "assets/opt/productos/llavero-i-love-you/4.jpg",
        "assets/opt/productos/llavero-i-love-you/5.jpg"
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
      image_url: "assets/opt/productos/eevee/thumb.jpg",
      gallery: [
        "assets/opt/productos/eevee/1.jpg",
        "assets/opt/productos/eevee/2.jpg",
        "assets/opt/productos/eevee/3.jpg",
        "assets/opt/productos/eevee/4.jpg"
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
      image_url: "assets/opt/productos/cerdito/thumb.jpg",
      gallery: [
        "assets/opt/productos/cerdito/1.jpg",
        "assets/opt/productos/cerdito/2.jpg",
        "assets/opt/productos/cerdito/3.jpg",
        "assets/opt/productos/cerdito/4.jpg",
        "assets/opt/productos/cerdito/5.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 13,
      created_at: "2026-03-10T14:00:00Z"
    }
  ];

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
    if (!url) return "assets/opt/logo.jpg";
    if (/^(https?:|data:|blob:)/i.test(url)) return url;
    return encodeURI(url);
  }

  function normalizeProducts(products, categories) {
    const map = new Map(categories.map((c) => [c.id, c.name]));
    return products.map((p) => {
      const primary = p.image_url || "assets/opt/logo.jpg";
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
  // API PÚBLICA Y ADMINISTRATIVA (SEGURA)
  // =========================================================================

  const DataService = {
    isLiveMode,
    config: cfg,
    AVAILABLE_COLORS,
    formatCOP,
    formatDate,
    buildWhatsAppUrl,
    resolveAssetUrl,
    slugify,

    // ---- AUTENTICACIÓN (EXCLUSIVA POR SUPABASE AUTH) ----
    async getSession() {
      if (!isLiveMode) return null;
      const { data, error } = await supabaseClient.auth.getSession();
      if (error) throw error;
      return data.session;
    },

    async signIn(email, password) {
      if (!isLiveMode) {
        throw new Error(
          "Acceso bloqueado por seguridad: configura tus credenciales de Supabase en config.js y crea tu usuario administrador en Supabase Auth."
        );
      }
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email.trim(),
        password
      });
      if (error) throw error;
      return data.session;
    },

    async signOut() {
      if (!isLiveMode) return;
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
    },

    onAuthStateChange(callback) {
      if (!isLiveMode) {
        return { data: { subscription: { unsubscribe() {} } } };
      }
      return supabaseClient.auth.onAuthStateChange((_event, session) => {
        callback(session);
      });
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
      return JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
    },

    async createCategory(name) {
      if (!isLiveMode) throw new Error("Conecta Supabase para gestionar categorías.");
      const cleanName = String(name || "").trim();
      if (!cleanName) throw new Error("Ingresa un nombre para la categoría.");
      const slug = slugify(cleanName);

      const { data, error } = await supabaseClient
        .from("categories")
        .insert([{ name: cleanName, slug }])
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async deleteCategory(id) {
      if (!isLiveMode) throw new Error("Conecta Supabase para gestionar categorías.");
      const { error } = await supabaseClient.from("categories").delete().eq("id", id);
      if (error) throw error;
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

      return normalizeProducts(
        DEFAULT_PRODUCTS.filter((p) => p.active !== false),
        DEFAULT_CATEGORIES
      );
    },

    async getAllProducts() {
      if (!isLiveMode) throw new Error("Inicia sesión con Supabase Auth.");
      const { data, error } = await supabaseClient
        .from("products")
        .select("*, categories(id, name, slug)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      const categories = await this.getCategories();
      return normalizeProducts(data || [], categories);
    },

    async uploadProductImage(file) {
      if (!file) return { image_url: null, image_path: null };
      if (!isLiveMode) throw new Error("Conecta Supabase Storage para subir imágenes.");

      const bucket = cfg.STORAGE_BUCKET_PRODUCTS || "productos";
      const filePath = sanitizeFilename(file.name);
      const { error: uploadError } = await supabaseClient.storage
        .from(bucket)
        .upload(filePath, file, { cacheControl: "2592000", upsert: false });
      if (uploadError) throw uploadError;

      const { data: publicData } = supabaseClient.storage
        .from(bucket)
        .getPublicUrl(filePath);
      return {
        image_url: publicData.publicUrl,
        image_path: filePath
      };
    },

    async createProduct(payload, imageFile) {
      if (!isLiveMode) throw new Error("Conecta Supabase para crear productos.");
      let imageInfo = {
        image_url: payload.image_url || "assets/opt/logo.jpg",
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

      const { data, error } = await supabaseClient
        .from("products")
        .insert([record])
        .select("*, categories(id, name, slug)")
        .single();
      if (error) throw error;
      return data;
    },

    async updateProduct(id, payload, imageFile) {
      if (!isLiveMode) throw new Error("Conecta Supabase para editar productos.");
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

      const { data, error } = await supabaseClient
        .from("products")
        .update(updates)
        .eq("id", id)
        .select("*, categories(id, name, slug)")
        .single();
      if (error) throw error;
      return data;
    },

    async toggleProductActive(id, active) {
      if (!isLiveMode) throw new Error("Conecta Supabase para modificar productos.");
      const { data, error } = await supabaseClient
        .from("products")
        .update({ active: Boolean(active) })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async deleteProduct(id, imagePath) {
      if (!isLiveMode) throw new Error("Conecta Supabase para eliminar productos.");
      const { error } = await supabaseClient.from("products").delete().eq("id", id);
      if (error) throw error;

      if (imagePath) {
        const bucket = cfg.STORAGE_BUCKET_PRODUCTS || "productos";
        await supabaseClient.storage.from(bucket).remove([imagePath]);
      }
      return true;
    },

    // ---- IDEAS DE CLIENTES ----
    async submitIdea(payload, file) {
      let fileMeta = {
        file_url: null,
        file_path: null,
        file_name: file ? file.name : null
      };

      if (file && isLiveMode) {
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

      return { ...record, live: false };
    },

    async getIdeas() {
      if (!isLiveMode) throw new Error("Inicia sesión con Supabase Auth.");
      const { data, error } = await supabaseClient
        .from("ideas")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },

    async updateIdeaStatus(id, status) {
      if (!isLiveMode) throw new Error("Inicia sesión con Supabase Auth.");
      const allowed = ["nueva", "cotizada", "en producción", "entregada"];
      if (!allowed.includes(status)) throw new Error("Estado no válido.");

      const { data, error } = await supabaseClient
        .from("ideas")
        .update({ status })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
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
