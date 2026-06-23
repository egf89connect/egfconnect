/* ============================================================================
   egfconnect · ARCHIVO DE CONTENIDO EDITABLE
   ----------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para cambiar los textos, el
   teléfono, el email, los servicios o las imágenes de la galería.

   CÓMO EDITARLO (muy fácil):
   1. Haz clic derecho sobre este archivo  ->  "Abrir con"  ->  "Bloc de notas".
   2. Cambia SOLO el texto que está entre comillas "  ...  ".
   3. NO borres las comillas, ni las comas, ni los corchetes [ ].
   4. Guarda (Archivo -> Guardar) y recarga la página web.

   Consejo: si algo deja de funcionar, seguramente borraste una coma o una
   comilla por error. Vuelve a revisar la línea que cambiaste.
   ========================================================================== */

window.__EGFCONNECT__ = {

  /* ----------------------------------------------------------------------
     1) MARCA  ·  Nombre, siglas y eslogan
     ---------------------------------------------------------------------- */
  marca: {
    nombre: "egfconnect",
    siglas: "egf",                 // Se usa en la pantalla de carga (splash)
    eslogan: "Conectamos tu negocio local con el mundo digital.",
    // Logos (déjalos así salvo que cambies los archivos en assets/img/)
    logoTransparente: "assets/img/logo-egfconnect-sin-fondo.png",
    logoEstandar: "assets/img/logo-egfconnect.png"
  },

  /* ----------------------------------------------------------------------
     2) DATOS DE CONTACTO  ·  Cámbialos por los tuyos reales
     ---------------------------------------------------------------------- */
  contacto: {
    email: "egf89connect@gmail.com",
    // Teléfono en formato internacional, SIN espacios, para WhatsApp:
    telefonoWhatsapp: "34647276803",
    // Teléfono "bonito" tal y como quieres que se LEA en la web:
    telefonoVisible: "+34 647 27 68 03",
    zonaServicio: "Tarragona · Trabajo 100% online para toda España",
    // Mensaje que aparecerá escrito al abrir WhatsApp:
    mensajeWhatsapp: "Hola egfconnect, me gustaría pedir un presupuesto para mi negocio."
  },

  /* ----------------------------------------------------------------------
     3) HERO  ·  El primer bloque grande que se ve al entrar
     ---------------------------------------------------------------------- */
  hero: {
    kicker: "Diseño Web · Branding · Google Maps · Mantenimiento · Citas online",
    tituloLinea1: "Llevamos tu negocio",
    tituloLinea2: "al siguiente nivel.",
    subtitulo: "Creamos tu web y tu marca, te hacemos visible en Google, lo mantenemos todo a punto y sumamos reservas online. Tu negocio 100 % digital, en un solo sitio y sin tecnicismos.",
    ctaPrincipal: "Pedir Presupuesto",
    ctaSecundario: "Ver Trabajos"
  },

  /* ----------------------------------------------------------------------
     4) MARQUEE  ·  La banda azul deslizante bajo el hero
     ---------------------------------------------------------------------- */
  marquee: [
    "Diseño Web a Medida",
    "Branding Local con Identidad",
    "Posicionamiento en Google Maps",
    "Mantenimiento y Soporte Continuo",
    "Citas y Reservas Online",
    "Sin Complicaciones Técnicas",
    "Más Visibilidad, Más Clientes",
    "egfconnect"
  ],

  /* ----------------------------------------------------------------------
     5) PROPUESTA DE VALOR  ·  Sección 01
     ---------------------------------------------------------------------- */
  valor: {
    titulo: "¿Por qué tu negocio necesita estar en digital hoy en día?",
    parrafos: [
      "Tus clientes ya no buscan en la guía de teléfonos: buscan en Google. Si no apareces, simplemente no existes para ellos. Una web profesional y una buena ficha en Google Maps te abren las puertas las 24 horas, todos los días.",
      "Una buena presencia digital transmite confianza antes incluso de que entren por tu puerta. Es tu mejor escaparate, trabajando por ti incluso mientras duermes.",
      "Y lo mejor: captas clientes de forma automática. Tu web informa, convence, recibe reservas y consigue que te llamen, mientras tú atiendes tu negocio. Y nosotros la mantenemos siempre a punto."
    ],
    bullets: [
      "Visible las 24 horas, los 365 días",
      "Genera confianza desde el primer vistazo",
      "Capta clientes y reservas de forma automática",
      "Con mantenimiento y soporte cercano"
    ]
  },

  /* ----------------------------------------------------------------------
     6) SERVICIOS  ·  Sección 02 (las 3 tarjetas grandes a pantalla completa)
     ---------------------------------------------------------------------- */
  /* Cada servicio tiene:
       precio     -> texto que se muestra como precio (ej. "Presupuesto a medida" o "Desde 490 €")
       modalidad  -> "Pago único" o "Cuota mensual"
       icono      -> NO TOCAR (enlaza con el dibujo). Valores: web, branding, maps, soporte, citas */
  servicios: [
    {
      indice: "01",
      titulo: "Diseño Web Profesional",
      subtitulo: "Desarrollo estático a medida",
      descripcion: "Páginas web modernas, rápidas y totalmente adaptadas a móviles. Diseñadas para que tus clientes encuentren lo que buscan al instante y sin rodeos técnicos.",
      puntos: ["Adaptable a móvil y tablet", "Carga ultrarrápida", "Diseño a tu medida"],
      precio: "Desde 590 €",
      modalidad: "Pago único",
      acento: "#00A8E8",              // Azul Cian
      icono: "web"
    },
    {
      indice: "02",
      titulo: "Branding Local",
      subtitulo: "Identidad digital con alma",
      descripcion: "Creación y rediseño de logotipos, paletas de colores corporativas y tipografías que transmiten la esencia de tu negocio y generan confianza desde el primer vistazo.",
      puntos: ["Logotipo profesional", "Paleta de colores propia", "Identidad coherente"],
      precio: "Desde 290 €",
      modalidad: "Pago único",
      acento: "#0E2F56",              // Azul Marino
      icono: "branding"
    },
    {
      indice: "03",
      titulo: "Posicionamiento en Google Maps",
      subtitulo: "Visibilidad en tu zona",
      descripcion: "Optimización de tu ficha de Google Business Profile para que los vecinos de tu barrio y ciudad te encuentren los primeros cuando busquen tus servicios.",
      puntos: ["Apareces el primero", "Más visitas a tu local", "Reseñas que convierten"],
      precio: "Desde 190 €",
      modalidad: "Pago único",
      acento: "#10B981",              // Verde Éxito
      icono: "maps"
    },
    {
      indice: "04",
      titulo: "Mantenimiento y Soporte",
      subtitulo: "Tu web siempre a punto",
      descripcion: "Copias de seguridad, actualizaciones, pequeños cambios y soporte cercano para que tu web esté siempre rápida, segura y al día. Tú te ocupas de tu negocio; nosotros, de tu web.",
      puntos: ["Copias de seguridad", "Cambios y actualizaciones", "Soporte prioritario"],
      precio: "Desde 29 €/mes",
      modalidad: "Cuota mensual",
      acento: "#6366F1",              // Índigo
      icono: "soporte"
    },
    {
      indice: "05",
      titulo: "Sistema de Citas Previas",
      subtitulo: "Reservas online 24/7",
      descripcion: "Un sistema sencillo para que tus clientes reserven cita, mesa o servicio desde tu web a cualquier hora, sin llamadas ni mensajes. Menos huecos vacíos y menos tiempo al teléfono.",
      puntos: ["Reservas 24 horas", "Menos llamadas", "Avisos automáticos"],
      precio: "Desde 19 €/mes",
      modalidad: "Cuota mensual",
      acento: "#F59E0B",              // Ámbar
      icono: "citas"
    }
  ],

  /* ----------------------------------------------------------------------
     6.b) PACK TODO EN UNO  ·  La oferta que reúne todos los servicios
     ---------------------------------------------------------------------- */
  pack: {
    etiqueta: "Solución completa",
    badge: "★ Recomendado",
    titulo: "Pack Todo en Uno",
    descripcion: "¿No sabes por dónde empezar? Lo montamos todo por ti: web profesional, identidad de marca, posicionamiento en Google Maps, mantenimiento continuo y sistema de reservas. Tu negocio 100 % digitalizado, sin preocupaciones y con un único interlocutor.",
    incluye: [
      "Diseño Web Profesional",
      "Branding Local",
      "Posicionamiento en Google Maps",
      "Mantenimiento y Soporte",
      "Sistema de Citas Previas"
    ],
    precio: "Desde 990 €",
    modalidad: "Pago único + 39 €/mes",
    cta: "Quiero el pack completo"
  },

  /* ----------------------------------------------------------------------
     7) PROCESO  ·  Sección 03 (las 4 fases de trabajo)
     ---------------------------------------------------------------------- */
  proceso: [
    {
      fase: "Fase 1",
      titulo: "Conectar",
      descripcion: "Charla inicial para entender las necesidades reales de tu negocio."
    },
    {
      fase: "Fase 2",
      titulo: "Diseñar",
      descripcion: "Creación de la propuesta visual y de marca alineada con tus valores."
    },
    {
      fase: "Fase 3",
      titulo: "Desarrollar",
      descripcion: "Construcción técnica optimizada, rápida y limpia de la web."
    },
    {
      fase: "Fase 4",
      titulo: "Lanzar y acompañar",
      descripcion: "Publicamos tu web, optimizamos tu visibilidad local y te acompañamos después con mantenimiento, soporte y reservas online."
    }
  ],

  /* ----------------------------------------------------------------------
     8) PORTAFOLIO  ·  Sección 04 (las imágenes que se deslizan)
     ----------------------------------------------------------------------
     Para cambiar una imagen:
       a) Copia tu imagen dentro de la carpeta  assets/img/
       b) Sustituye la dirección de abajo por:  "assets/img/mi-imagen.jpg"
       c) Cambia también el texto de "titulo" para describir el trabajo.
     ---------------------------------------------------------------------- */
  portafolio: {
    fila1: [
      { img: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Web para hostelería" },
      { img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Identidad de marca" },
      { img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Reservas online" },
      { img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Panel y analítica" }
    ],
    fila2: [
      { img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Web para restaurantes" },
      { img: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Branding para comercio" },
      { img: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Web para floristería" },
      { img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Reservas para clínicas" }
    ],
    fila3: [
      { img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Web corporativa" },
      { img: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Tienda online" },
      { img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Google Maps" },
      { img: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=900&q=80", titulo: "Ejemplo · Sistema de citas" }
    ]
  },

  /* ----------------------------------------------------------------------
     8.b) PREGUNTAS FRECUENTES (FAQ)
     ----------------------------------------------------------------------
     Para añadir una pregunta, copia un bloque { pregunta: "...", respuesta: "..." }
     y pégalo dentro de los corchetes, separado por una coma.
     ---------------------------------------------------------------------- */
  faq: [
    {
      pregunta: "¿Cuánto cuesta una página web?",
      respuesta: "Cada negocio es distinto, así que trabajamos con presupuesto a medida y sin sorpresas. Nos cuentas qué necesitas, te damos un precio cerrado por adelantado y tú decides. Sin letra pequeña."
    },
    {
      pregunta: "¿Cuánto tardaréis en tenerla lista?",
      respuesta: "Depende del tamaño del proyecto, pero una web profesional para un comercio o pyme suele estar lista en 2-3 semanas desde que tenemos los textos y las fotos. Te damos una fecha estimada antes de empezar."
    },
    {
      pregunta: "No tengo ni idea de tecnología, ¿es un problema?",
      respuesta: "Para nada, justo para eso estamos. Nos encargamos de absolutamente todo el lado técnico (dominio, alojamiento, configuración…) y te lo explicamos en cristiano. Tú solo te ocupas de tu negocio."
    },
    {
      pregunta: "¿Qué incluye el mantenimiento y soporte?",
      respuesta: "Copias de seguridad periódicas, actualizaciones, pequeños cambios de textos o imágenes y soporte cercano cuando lo necesites. Tu web siempre rápida, segura y al día, sin que tengas que estar pendiente."
    },
    {
      pregunta: "¿El sistema de citas sirve para mi tipo de negocio?",
      respuesta: "Sí. Funciona para peluquerías, clínicas, fisioterapia, restaurantes, asesorías y cualquier negocio que trabaje con reservas o citas. Tus clientes reservan online 24/7 y tú reduces llamadas y huecos vacíos."
    },
    {
      pregunta: "¿Conseguiréis que aparezca en Google Maps?",
      respuesta: "Optimizamos tu ficha de Google Business Profile para que tu negocio salga cuando los vecinos de tu zona buscan tus servicios. La visibilidad mejora con el tiempo, pero verás resultados desde las primeras semanas."
    },
    {
      pregunta: "Una vez publicada, ¿quién se encarga de los cambios?",
      respuesta: "De los cambios nos encargamos nosotros. Así nos aseguramos de que todo siga funcionando perfecto y de que la web no se rompa. Tú nos dices qué quieres cambiar y lo dejamos listo, normalmente el mismo día."
    }
  ],

  /* ----------------------------------------------------------------------
     9) FORMULARIO  ·  Opciones del desplegable "¿Qué servicio necesitas?"
     ---------------------------------------------------------------------- */
  formularioServicios: [
    "Diseño Web Profesional",
    "Branding Local",
    "Posicionamiento en Google Maps",
    "Mantenimiento y Soporte",
    "Sistema de Citas Previas",
    "Pack Todo en Uno",
    "Varios servicios / No estoy seguro"
  ],

  /* ----------------------------------------------------------------------
     10) LEGAL  ·  Enlaces del pie de página (cámbialos cuando los tengas)
     ---------------------------------------------------------------------- */
  legal: {
    avisoLegal: "#",
    privacidad: "#",
    cookies: "#"
  },

  /* ----------------------------------------------------------------------
     11) SEO LOCAL  ·  Datos para que Google entienda y posicione tu negocio
     ----------------------------------------------------------------------
     Rellena esto con tus datos REALES. Cuanto más completo y verídico, mejor.
     ⚠️ Si trabajas solo online o a domicilio, deja la dirección VACÍA ("") y
     rellena solo la "zonaServicio". NUNCA pongas una dirección falsa: Google
     penaliza los datos inventados o que no coinciden con tu ficha de Google.
     ---------------------------------------------------------------------- */
  seo: {
    // Dirección final de tu web cuando esté publicada (con https:// y barra final).
    dominio: "https://www.egfconnect.es/",

    // Título y descripción que aparecen en los resultados de Google.
    // Truco SEO local: incluye tu ciudad. Ej.: "...Branding en Valencia".
    metaTitulo: "Diseño Web y Branding en Tarragona · egfconnect",
    metaDescripcion: "Diseño web, branding y posicionamiento en Google Maps para negocios y comercios de Tarragona. Conectamos tu negocio local con el mundo digital. Pide presupuesto sin compromiso.",

    // Zona(s) donde quieres aparecer. Ej.: "Valencia", "Comunidad Valenciana", "España".
    zonaServicio: "Tarragona y provincia",

    // Datos del negocio para la ficha de Google.
    telefono: "+34 647 27 68 03",
    priceRange: "€€",

    // Dirección física (DÉJALA VACÍA si trabajas online / a domicilio).
    direccion: "",
    codigoPostal: "",
    localidad: "",
    provincia: "",
    pais: "ES",

    // Redes sociales (ayudan al posicionamiento). Pon las URLs completas, por ejemplo:
    // redes: ["https://www.instagram.com/egfconnect", "https://www.facebook.com/egfconnect"]
    redes: []
  }
};
