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
    { id: "cat-sensoriales", name: "Sensoriales", slug: "sensoriales", created_at: "2026-03-01T12:01:30Z" },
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
      image_url: ".agents/materiales/Pokebola con base/pokebola_con_base_02.jpg",
      gallery: [
        ".agents/materiales/Pokebola con base/pokebola_con_base_02.jpg",
        ".agents/materiales/Pokebola con base/pokebola_con_base_01.jpg",
        ".agents/materiales/Pokebola con base/pokebola_con_base_03.jpg",
        ".agents/materiales/Pokebola con base/pokebola_con_base_04.jpg",
        ".agents/materiales/Pokebola con base/pokebola_con_base_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 5,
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
      image_url: ".agents/materiales/Clicker Grogu/clicker_grogu_01.jpg",
      gallery: [
        ".agents/materiales/Clicker Grogu/clicker_grogu_01.jpg",
        ".agents/materiales/Clicker Grogu/clicker_grogu_02.jpg",
        ".agents/materiales/Clicker Grogu/clicker_grogu_03.jpg",
        ".agents/materiales/Clicker Grogu/clicker_grogu_04.jpg",
        ".agents/materiales/Clicker Grogu/clicker_grogu_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 6,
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
      image_url: ".agents/materiales/Dragon articulado/dragon_articulado_01.jpg",
      gallery: [
        ".agents/materiales/Dragon articulado/dragon_articulado_01.jpg",
        ".agents/materiales/Dragon articulado/dragon_articulado_02.jpg",
        ".agents/materiales/Dragon articulado/dragon_articulado_03.jpg",
        ".agents/materiales/Dragon articulado/dragon_articulado_04.jpg",
        ".agents/materiales/Dragon articulado/dragon_articulado_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 7,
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
      image_url: ".agents/materiales/Cuadro silueta Luffy/cuadro_silueta_luffy_01.jpg",
      gallery: [
        ".agents/materiales/Cuadro silueta Luffy/cuadro_silueta_luffy_01.jpg",
        ".agents/materiales/Cuadro silueta Luffy/cuadro_silueta_luffy_02.jpg",
        ".agents/materiales/Cuadro silueta Luffy/cuadro_silueta_luffy_03.jpg",
        ".agents/materiales/Cuadro silueta Luffy/cuadro_silueta_luffy_04.jpg",
        ".agents/materiales/Cuadro silueta Luffy/cuadro_silueta_luffy_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 8,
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
      image_url: ".agents/materiales/Osito estilo tejido/osito_estilo_amigurumi_01.jpg",
      gallery: [
        ".agents/materiales/Osito estilo tejido/osito_estilo_amigurumi_01.jpg",
        ".agents/materiales/Osito estilo tejido/osito_estilo_amigurumi_02.jpg",
        ".agents/materiales/Osito estilo tejido/osito_estilo_amigurumi_03.jpg",
        ".agents/materiales/Osito estilo tejido/osito_estilo_amigurumi_04.jpg",
        ".agents/materiales/Osito estilo tejido/osito_estilo_amigurumi_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 9,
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
      image_url: ".agents/materiales/Ajolote con corazon/ajolote_con_corazon_01.jpg",
      gallery: [
        ".agents/materiales/Ajolote con corazon/ajolote_con_corazon_01.jpg",
        ".agents/materiales/Ajolote con corazon/ajolote_con_corazon_02.jpg",
        ".agents/materiales/Ajolote con corazon/ajolote_con_corazon_03.jpg",
        ".agents/materiales/Ajolote con corazon/ajolote_con_corazon_04.jpg",
        ".agents/materiales/Ajolote con corazon/ajolote_con_corazon_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 10,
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
      image_url: ".agents/materiales/Conejito estilo amigurumi/conejito_estilo_amigurumi_01.jpg",
      gallery: [
        ".agents/materiales/Conejito estilo amigurumi/conejito_estilo_amigurumi_01.jpg",
        ".agents/materiales/Conejito estilo amigurumi/conejito_estilo_amigurumi_02.jpg",
        ".agents/materiales/Conejito estilo amigurumi/conejito_estilo_amigurumi_03.jpg",
        ".agents/materiales/Conejito estilo amigurumi/conejito_estilo_amigurumi_04.jpg",
        ".agents/materiales/Conejito estilo amigurumi/conejito_estilo_amigurumi_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 11,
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
      image_url: ".agents/materiales/Llavero de honguito/llavero_de_honguito_01.jpg",
      gallery: [
        ".agents/materiales/Llavero de honguito/llavero_de_honguito_01.jpg",
        ".agents/materiales/Llavero de honguito/llavero_de_honguito_02.jpg",
        ".agents/materiales/Llavero de honguito/llavero_de_honguito_03.jpg",
        ".agents/materiales/Llavero de honguito/llavero_de_honguito_04.jpg",
        ".agents/materiales/Llavero de honguito/llavero_de_honguito_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 12,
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
      image_url: ".agents/materiales/Keycap Gengar/keycap_gengar_01.jpg",
      gallery: [
        ".agents/materiales/Keycap Gengar/keycap_gengar_01.jpg",
        ".agents/materiales/Keycap Gengar/keycap_gengar_02.jpg",
        ".agents/materiales/Keycap Gengar/keycap_gengar_03.jpg",
        ".agents/materiales/Keycap Gengar/keycap_gengar_04.jpg",
        ".agents/materiales/Keycap Gengar/keycap_gengar_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 13,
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
      image_url: ".agents/materiales/Mini cactus con materita/mini_cactus_con_materita_01.jpg",
      gallery: [
        ".agents/materiales/Mini cactus con materita/mini_cactus_con_materita_01.jpg",
        ".agents/materiales/Mini cactus con materita/mini_cactus_con_materita_02.jpg",
        ".agents/materiales/Mini cactus con materita/mini_cactus_con_materita_03.jpg",
        ".agents/materiales/Mini cactus con materita/mini_cactus_con_materita_04.jpg",
        ".agents/materiales/Mini cactus con materita/mini_cactus_con_materita_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 14,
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
      image_url: ".agents/materiales/Llavero I Love You/llavero_i_love_you_01.jpg",
      gallery: [
        ".agents/materiales/Llavero I Love You/llavero_i_love_you_01.jpg",
        ".agents/materiales/Llavero I Love You/llavero_i_love_you_02.jpg",
        ".agents/materiales/Llavero I Love You/llavero_i_love_you_03.jpg",
        ".agents/materiales/Llavero I Love You/llavero_i_love_you_04.jpg",
        ".agents/materiales/Llavero I Love You/llavero_i_love_you_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 15,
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
      image_url: ".agents/materiales/Figura Eevee/figura_eevee_01.jpg",
      gallery: [
        ".agents/materiales/Figura Eevee/figura_eevee_01.jpg",
        ".agents/materiales/Figura Eevee/figura_eevee_02.jpg",
        ".agents/materiales/Figura Eevee/figura_eevee_03.jpg",
        ".agents/materiales/Figura Eevee/figura_eevee_04.jpg",
        ".agents/materiales/Figura Eevee/figura_eevee_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 16,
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
      image_url: ".agents/materiales/Llavero de cerdito amigurumi/llavero_de_cerdito_amigurumi_01.jpg",
      gallery: [
        ".agents/materiales/Llavero de cerdito amigurumi/llavero_de_cerdito_amigurumi_01.jpg",
        ".agents/materiales/Llavero de cerdito amigurumi/llavero_de_cerdito_amigurumi_02.jpg",
        ".agents/materiales/Llavero de cerdito amigurumi/llavero_de_cerdito_amigurumi_03.jpg",
        ".agents/materiales/Llavero de cerdito amigurumi/llavero_de_cerdito_amigurumi_04.jpg",
        ".agents/materiales/Llavero de cerdito amigurumi/llavero_de_cerdito_amigurumi_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 3,
      created_at: "2026-03-10T14:00:00Z"
    },
    {
      id: "prod-zoro-minifunko",
      name: "MiniFunko Roronoa Zoro (7 cm)",
      description:
        "Figura coleccionable estilo MiniFunko de Roronoa Zoro (One Piece) de 7 cm con sus tres katanas y base negra de exhibición, impresa en 3D multicolor en PLA. Ideal para repisas, escritorios y fans del anime.",
      price_cop: 20000,
      category_id: "cat-figuras",
      category_name: "Figuras",
      badge: "Anime",
      image_url: ".agents/materiales/MiniFunko Roronoa Zoro/figura_roronoa_zoro_01.jpg",
      gallery: [
        ".agents/materiales/MiniFunko Roronoa Zoro/figura_roronoa_zoro_01.jpg",
        ".agents/materiales/MiniFunko Roronoa Zoro/figura_roronoa_zoro_02.jpg",
        ".agents/materiales/MiniFunko Roronoa Zoro/figura_roronoa_zoro_03.jpg",
        ".agents/materiales/MiniFunko Roronoa Zoro/figura_roronoa_zoro_04.jpg",
        ".agents/materiales/MiniFunko Roronoa Zoro/figura_roronoa_zoro_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 4,
      created_at: "2026-03-10T13:55:00Z"
    },
    {
      id: "prod-cuadro-one-piece",
      name: "Cuadro 3D One Piece (15 cm)",
      description:
        "Cuadro decorativo 3D en relieve multicolor de 15 cm con calavera pirata y tipografía de One Piece en tonos rojo, amarillo y negro texturizado. Liviano y listo para colgar en habitación o setup.",
      price_cop: 15000,
      category_id: "cat-decoracion",
      category_name: "Decoración",
      badge: "Cuadro 3D",
      image_url: ".agents/materiales/Cuadro One Piece/cuadro_one_piece_01.jpg",
      gallery: [
        ".agents/materiales/Cuadro One Piece/cuadro_one_piece_01.jpg",
        ".agents/materiales/Cuadro One Piece/cuadro_one_piece_02.jpg",
        ".agents/materiales/Cuadro One Piece/cuadro_one_piece_03.jpg",
        ".agents/materiales/Cuadro One Piece/cuadro_one_piece_04.jpg",
        ".agents/materiales/Cuadro One Piece/cuadro_one_piece_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 2,
      created_at: "2026-03-10T13:50:00Z"
    },
    {
      id: "prod-joker-capas",
      name: "Cuadro 3D Joker en Capas (10 cm)",
      description:
        "Cuadro multicapa en relieve 3D del Joker de 10 cm impreso en varios colores (azul, amarillo, verde, blanco, rojo y morado) con efecto de profundidad. Personalizable en tamaño y combinación de colores.",
      price_cop: 30000,
      category_id: "cat-decoracion",
      category_name: "Decoración",
      badge: "Multicapa",
      image_url: ".agents/materiales/Joker capas/joker_capas_01.jpeg?v=20261224-4",
      gallery: [
        ".agents/materiales/Joker capas/joker_capas_01.jpeg?v=20261224-4",
        ".agents/materiales/Joker capas/joker_capas_05.jpeg?v=20261224-4",
        ".agents/materiales/Joker capas/joker_capas_02.jpeg?v=20261224-4",
        ".agents/materiales/Joker capas/joker_capas_03.jpeg?v=20261224-4",
        ".agents/materiales/Joker capas/joker_capas_04.jpeg?v=20261224-4",
        ".agents/materiales/Joker capas/joker_capas_06.jpeg?v=20261224-4"
      ],
      image_path: null,
      active: true,
      featured_order: 1,
      created_at: "2026-03-10T13:45:00Z"
    },
    {
      id: "prod-cuadros-circulares-anime",
      name: "Cuadros Circulares de Anime (21 cm)",
      description:
        "Colección de cuadros circulares de 21 cm en silueta 3D de personajes icónicos de anime (Dragon Ball, One Piece y más). Livianos, fáciles de instalar en pared y disponibles en otros tamaños.",
      price_cop: 15000,
      category_id: "cat-decoracion",
      category_name: "Decoración",
      badge: "Decoración",
      image_url: ".agents/materiales/Cuadros circulares de anime/cuadros_circulares_de_anime_01.jpg",
      gallery: [
        ".agents/materiales/Cuadros circulares de anime/cuadros_circulares_de_anime_01.jpg",
        ".agents/materiales/Cuadros circulares de anime/cuadros_circulares_de_anime_02.jpg",
        ".agents/materiales/Cuadros circulares de anime/cuadros_circulares_de_anime_03.jpg",
        ".agents/materiales/Cuadros circulares de anime/cuadros_circulares_de_anime_04.jpg",
        ".agents/materiales/Cuadros circulares de anime/cuadros_circulares_de_anime_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 17,
      created_at: "2026-03-10T13:40:00Z"
    },
    {
      id: "prod-silueta-leon",
      name: "Silueta Geométrica de León (21 cm)",
      description:
        "Decoración geométrica de león de 21 cm impresa en 3D con líneas limpias de alto contraste. Ultraliviana para fijar con cinta doble faz en sala, estudio o habitación; disponible en el color que elijas.",
      price_cop: 15000,
      category_id: "cat-decoracion",
      category_name: "Decoración",
      badge: "Geométrico",
      image_url: ".agents/materiales/Silueta geometrica de leon/silueta_geometrica_de_leon_01.jpg",
      gallery: [
        ".agents/materiales/Silueta geometrica de leon/silueta_geometrica_de_leon_01.jpg",
        ".agents/materiales/Silueta geometrica de leon/silueta_geometrica_de_leon_02.jpg",
        ".agents/materiales/Silueta geometrica de leon/silueta_geometrica_de_leon_03.jpg",
        ".agents/materiales/Silueta geometrica de leon/silueta_geometrica_de_leon_04.jpg",
        ".agents/materiales/Silueta geometrica de leon/silueta_geometrica_de_leon_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 18,
      created_at: "2026-03-10T13:35:00Z"
    },
    {
      id: "prod-cubo-infinito",
      name: "Cubo Infinito Sensorial 3D",
      description:
        "Cubo infinito articulado impreso de una sola pieza con textura geométrica antideslizante. Se pliega y despliega sin parar para relajar las manos mientras estudias o trabajas.",
      price_cop: 12000,
      category_id: "cat-sensoriales",
      category_name: "Sensoriales",
      badge: "Antiestrés",
      image_url: ".agents/materiales/Cubo infinito/cubo_infinito_01.jpg",
      gallery: [
        ".agents/materiales/Cubo infinito/cubo_infinito_01.jpg",
        ".agents/materiales/Cubo infinito/cubo_infinito_02.jpg",
        ".agents/materiales/Cubo infinito/cubo_infinito_03.jpg",
        ".agents/materiales/Cubo infinito/cubo_infinito_04.jpg",
        ".agents/materiales/Cubo infinito/cubo_infinito_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 19,
      created_at: "2026-03-10T13:30:00Z"
    },
    {
      id: "prod-esfera-sensorial",
      name: "Mini Esfera Sensorial Articulada",
      description:
        "Esfera antiestrés con relieve táctil y mecanismo desplegable impreso en 3D. Ideal como juguete sensorial portátil para aliviar tensión y mantener las manos ocupadas.",
      price_cop: 11000,
      category_id: "cat-sensoriales",
      category_name: "Sensoriales",
      badge: "Sensorial",
      image_url: ".agents/materiales/Mini esfera sensorial/mini_esfera_sensorial_01.jpg",
      gallery: [
        ".agents/materiales/Mini esfera sensorial/mini_esfera_sensorial_01.jpg",
        ".agents/materiales/Mini esfera sensorial/mini_esfera_sensorial_02.jpg",
        ".agents/materiales/Mini esfera sensorial/mini_esfera_sensorial_03.jpg",
        ".agents/materiales/Mini esfera sensorial/mini_esfera_sensorial_04.jpg",
        ".agents/materiales/Mini esfera sensorial/mini_esfera_sensorial_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 20,
      created_at: "2026-03-10T13:25:00Z"
    },
    {
      id: "prod-mariposa-voladora",
      name: "Mariposa Voladora Mecánica 3D",
      description:
        "Mariposa bicolor impresa en 3D con mecanismo de cuerda elástica que sale volando al soltarla o abrirla dentro de una tarjeta o caja sorpresa. Personalizable en tus colores favoritos.",
      price_cop: 3000,
      category_id: "cat-sensoriales",
      category_name: "Sensoriales",
      badge: "Interactiva",
      image_url: ".agents/materiales/Mariposa voladora/mariposa_voladora_01.jpg",
      gallery: [
        ".agents/materiales/Mariposa voladora/mariposa_voladora_01.jpg",
        ".agents/materiales/Mariposa voladora/mariposa_voladora_02.jpg",
        ".agents/materiales/Mariposa voladora/mariposa_voladora_03.jpg",
        ".agents/materiales/Mariposa voladora/mariposa_voladora_04.jpg",
        ".agents/materiales/Mariposa voladora/mariposa_voladora_05.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 21,
      created_at: "2026-03-10T13:20:00Z"
    },
    {
      id: "prod-iman-mascota",
      name: "Imán Personalizado de Mascota (5 cm)",
      description:
        "Imán 3D multicolor de 5 cm en relieve personalizado con la carita de tu mascota y el nombre o frase de tu familia. Detalle único y duradero para la nevera o superficies metálicas.",
      price_cop: 7000,
      category_id: "cat-accesorios",
      category_name: "Accesorios",
      badge: "Personalizado",
      image_url: ".agents/materiales/Iman personalizado de mascota/iman_personalizado_de_mascota_01.jpg",
      gallery: [
        ".agents/materiales/Iman personalizado de mascota/iman_personalizado_de_mascota_01.jpg",
        ".agents/materiales/Iman personalizado de mascota/iman_personalizado_de_mascota_02.jpg",
        ".agents/materiales/Iman personalizado de mascota/iman_personalizado_de_mascota_03.jpg",
        ".agents/materiales/Iman personalizado de mascota/iman_personalizado_de_mascota_04.jpg"
      ],
      image_path: null,
      active: true,
      featured_order: 22,
      created_at: "2026-03-10T13:15:00Z"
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
    const num = Number(value);
    if (!num || num <= 0) return "Cotizar por WhatsApp";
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
