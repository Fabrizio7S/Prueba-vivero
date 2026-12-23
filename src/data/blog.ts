// ============================================================================
//  BLOG DE CUIDADOS — Vivero Nativa
//  Cada artículo genera automáticamente su ruta (/blog/<slug>), su HTML
//  prerenderizado con SEO (BlogPosting + BreadcrumbList + FAQPage), su entrada
//  en sitemap.xml y queda conectado con Nativa Assistant (el chatbot).
//
//  Para publicar los 2 artículos mensuales:
//    1. Agrega un objeto BlogPost al inicio del arreglo `blogPosts`.
//    2. Usa fotos reales de `public/Web/...` y slugs reales de `src/data/plantas.ts`.
//    3. Ejecuta `npm run build` para generar las nuevas páginas estáticas.
// ============================================================================

import { vivero } from "../config/vivero.ts";

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
  image?: string;
  imageAlt?: string;
  /** Enlace opcional a una ficha real del catálogo dentro de la sección. */
  linkedProductSlug?: string;
  linkedProductLabel?: string;
}

// Categorías del blog: cada una tiene su propia página (/blog/categoria/<slug>).
export const blogCategories = [
  {
    slug: "cuidados-de-plantas",
    path: "/blog/categoria/cuidados-de-plantas",
    name: "Cuidados de plantas",
    seoTitle: `Cuidados de plantas: guías de riego y luz | ${vivero.nombre}`,
    description:
      "Guías para mantener sanas tus plantas: cuánto regar, qué luz necesitan y cómo resolver hojas amarillas en anturios, monsteras, orquídeas y más.",
  },
  {
    slug: "guias-de-compra",
    path: "/blog/categoria/guias-de-compra",
    name: "Guías de compra",
    seoTitle: `Guías para elegir y comprar plantas | ${vivero.nombre}`,
    description:
      "¿No sabes qué planta comprar? Ideas según tu luz, tu espacio o la persona a quien vas a regalar, con plantas reales y envío en Lima y todo el Perú.",
  },
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export function findBlogCategory(slug: string | undefined): BlogCategory | undefined {
  return blogCategories.find((category) => category.slug === slug);
}

export interface BlogPost {
  slug: string;
  path: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: BlogCategory["name"];
  publishedAt: string;
  publishedLabel: string;
  /** Fecha de la última revisión (ISO). Si falta, se usa publishedAt. */
  updatedAt?: string;
  readTime: string;
  /** Palabras clave del artículo (JSON-LD y etiquetas article:tag). */
  keywords: string[];
  coverImage: string;
  coverAlt: string;
  intro: string;
  keyTakeaways: string[];
  /** Muestra el test interactivo "¿Qué planta va contigo?" arriba del artículo. */
  test?: boolean;
  /** Ficha visual de un vistazo (luz, riego, dificultad...). */
  quickFacts: { label: string; value: string }[];
  sections: BlogSection[];
  productsTitle: string;
  productsSubtitle: string;
  productSlugs: string[];
  /** Enlaces rápidos opcionales a insumos del catálogo (sustratos, fertilizantes). */
  relatedSupplySlugs?: string[];
  /** Otros artículos del blog a enlazar al final (enlazado interno). */
  relatedPostSlugs?: string[];
  /** Enlaces internos a páginas SEO (envíos, regalos, vivero en Lurín). */
  landingLinks?: { label: string; path: string }[];
  faqs: BlogFaq[];
  whatsappMessage: string;
  whatsappCta: string;
  analyticsSource: string;
  /** Palabras clave que usa Nativa Assistant para sugerir esta guía en el chat. */
  chatbotKeywords: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "test-que-planta-va-contigo",
    test: true,
    quickFacts: [
      { label: "Duración", value: "30 segundos" },
      { label: "Preguntas", value: "Solo 3" },
      { label: "Resultado", value: "Con precio" },
      { label: "Pedido", value: "Por WhatsApp" },
    ],
    path: "/blog/test-que-planta-va-contigo",
    shortTitle: "Test: tu planta ideal",
    title: "Test: ¿qué planta va contigo?",
    seoTitle: `Test: ¿qué planta va contigo? | ${vivero.nombre}`,
    seoDescription:
      "Responde 3 preguntas sobre tu luz, tu tiempo y tu estilo y descubre qué planta de interior va contigo, con foto y precio. Envíos en Lima y todo el Perú.",
    excerpt: "Responde 3 preguntas y descubre tu planta ideal en 30 segundos, con foto y precio.",
    category: "Guías de compra",
    publishedAt: "2026-12-23",
    publishedLabel: "23 de diciembre de 2026",
    readTime: "Test de 30 segundos",
    keywords: ["qué planta va conmigo", "test de plantas", "qué planta elegir", "planta ideal para mi casa"],
    coverImage: "/Web/calathea-pavo-real-1-frontal.webp",
    coverAlt: "Calathea Pavo Real, una de las plantas del test de Vivero Nativa",
    intro: "¿No sabes cuál elegir? Responde 3 preguntas y te decimos qué planta va con tu espacio y contigo.",
    keyTakeaways: [
      "La luz de tu espacio es lo primero: ninguna planta vive a oscuras.",
      "Si olvidas regar, elige zamioculca, boa o bambú de la suerte.",
      "Si quieres color, el anturio y la orquídea dan flores que duran semanas.",
      "Para un escritorio, mejor una planta compacta como la peperomia.",
    ],
    sections: [
      {
        id: "perfil-resistente",
        heading: "El perfil relajado",
        paragraphs: ["Para quien quiere verde sin complicarse. La zamioculca tolera poca luz y riegos muy espaciados."],
        image: "/Web/zamioculca-negra-1-frontal.webp",
        imageAlt: "Zamioculca Negra en maceta",
        linkedProductSlug: "zamioculca-negra",
        linkedProductLabel: "Ver Zamioculca Negra",
      },
      {
        id: "perfil-color",
        heading: "El perfil colorido",
        paragraphs: ["Para quien quiere alegrar un espacio luminoso. El anturio rojo ofrece flores brillantes que duran semanas."],
        image: "/Web/anturio-rojo-1-frontal.webp",
        imageAlt: "Anturio Rojo con flores",
        linkedProductSlug: "anturio-rojo",
        linkedProductLabel: "Ver Anturio Rojo",
      },
      {
        id: "perfil-coleccionista",
        heading: "El perfil explorador",
        paragraphs: ["Para quien disfruta cuidar sus plantas. La Calathea Pavo Real pide humedad constante y premia con hojas espectaculares."],
        image: "/Web/calathea-pavo-real-1-frontal.webp",
        imageAlt: "Calathea Pavo Real de hojas decorativas",
        linkedProductSlug: "calathea-pavo-real",
        linkedProductLabel: "Ver Calathea Pavo Real",
      },
    ],
    productsTitle: "Plantas que pueden salirte en el test",
    productsSubtitle: "Todas están en nuestro catálogo, con entrega en Lima y envío a todo el Perú.",
    productSlugs: [
      "zamioculca-negra",
      "anturio-rojo",
      "orquidea-phalaenopsis-mini-lila",
      "boa-dorada",
      "monstera-thai-constellation",
      "calathea-pavo-real",
      "bambu-de-la-suerte",
      "peperomia-sandia",
    ],
    relatedPostSlugs: ["que-planta-regalar", "plantas-de-interior-para-poca-luz"],
    landingLinks: [{ label: "Plantas con envío a provincia", path: "/plantas-con-envio-a-provincia" }],
    faqs: [
      {
        question: "¿Cómo sé qué planta es para mí?",
        answer: "Fíjate primero en la luz que recibe tu espacio, luego en cuánto tiempo puedes dedicarle y al final en el estilo que te gusta. El test usa esas tres respuestas.",
      },
      {
        question: "¿Puedo pedir la planta que me salió?",
        answer: "Sí. Puedes agregarla al carrito o escribirnos por WhatsApp para confirmar disponibilidad y coordinar la entrega.",
      },
    ],
    whatsappMessage: "Hola, Vivero Nativa. Estuve haciendo el test de plantas y quisiera una recomendación.",
    whatsappCta: "Pedir asesoría por WhatsApp",
    analyticsSource: "blog_test",
    chatbotKeywords: ["test", "que planta va conmigo", "planta ideal"],
  },
  {
    slug: "como-cuidar-una-monstera",
    quickFacts: [
      { label: "Luz", value: "Indirecta brillante" },
      { label: "Riego", value: "Cada 7 a 14 días" },
      { label: "Dificultad", value: "Fácil" },
      { label: "Ojo", value: "Tóxica para mascotas" },
    ],
    path: "/blog/como-cuidar-una-monstera",
    shortTitle: "Cómo cuidar una monstera",
    title: "Cómo cuidar una monstera: luz, riego y qué hacer si no le salen agujeros",
    seoTitle: `Cómo cuidar una monstera: luz, riego y hojas | ${vivero.nombre}`,
    seoDescription:
      "Guía para cuidar una monstera en casa: cuánta luz necesita, cada cuántos días regar, tutor para trepar y por qué se ponen amarillas o no abren agujeros sus hojas.",
    excerpt:
      "Luz indirecta, riego medido y un buen tutor: las claves para que tu monstera crezca con hojas grandes y llenas de aberturas, y cómo resolver las hojas amarillas o sin agujeros.",
    category: "Cuidados de plantas",
    publishedAt: "2026-12-23",
    publishedLabel: "23 de diciembre de 2026",
    updatedAt: "2026-12-23",
    readTime: "6 min de lectura",
    keywords: [
      "cómo cuidar una monstera",
      "cuidados de la monstera",
      "monstera hojas amarillas",
      "monstera sin agujeros",
      "cada cuántos días se riega una monstera",
      "monstera thai constellation",
      "monstera adansonii",
    ],
    coverImage: "/Web/monstera-thai-constellation-1-frontal.webp",
    coverAlt: "Monstera Thai Constellation con hojas variegadas en maceta de Vivero Nativa",
    intro:
      "La monstera es una de las plantas de interior más pedidas por su follaje grande, brillante y lleno de aberturas. Es una trepadora tropical agradecida y de crecimiento rápido, pero responde muy mal a dos cosas: el exceso de agua y la falta de luz. Aquí tienes las reglas simples que seguimos en el vivero para que crezca sana, con hojas grandes y con sus aberturas características.",
    keyTakeaways: [
      "Luz indirecta brillante: con poca luz crece débil y sus hojas nuevas salen pequeñas y sin aberturas.",
      "Riega cuando los primeros 3 a 5 cm del sustrato estén secos; el exceso de agua es su peor enemigo.",
      "Dale un tutor o palo de musgo: al trepar desarrolla hojas más grandes y maduras.",
      "Las variedades variegadas, como la Thai Constellation, necesitan algo más de luz para conservar sus manchas crema.",
    ],
    sections: [
      {
        id: "luz-monstera",
        heading: "1. Luz: la razón número uno de hojas pequeñas y sin agujeros",
        paragraphs: [
          "La monstera crece bajo el dosel de la selva, así que agradece mucha claridad pero no el sol directo del mediodía, que quema sus hojas. Colócala cerca de una ventana luminosa, con cortina ligera si el sol entra de frente.",
          "Si la tienes en un rincón oscuro seguirá viva, pero crecerá alargada, con hojas pequeñas y con pocas o ninguna abertura. Acercarla a una ventana suele ser el cambio que más se nota en las hojas nuevas.",
        ],
        tip: "Gira la maceta un cuarto de vuelta cada par de semanas: la planta se inclina hacia la luz y así crece pareja en lugar de torcerse hacia un solo lado.",
        image: "/Web/monstera-thai-constellation-2-picado.webp",
        imageAlt: "Vista superior de una Monstera Thai Constellation con hojas variegadas",
        linkedProductSlug: "monstera-thai-constellation",
        linkedProductLabel: "Ver Monstera Thai Constellation",
      },
      {
        id: "riego-monstera",
        image: "/Web/monstera-thai-constellation-4-top.webp",
        imageAlt: "Monstera Thai Constellation vista desde arriba",
        heading: "2. Cada cuántos días regar una monstera",
        paragraphs: [
          "No hay un número de días exacto: depende de la luz, la temperatura y el tamaño de la maceta. La regla más fiable es comprobar el sustrato con el dedo antes de cada riego.",
        ],
        bullets: [
          "Introduce el dedo 3 a 5 cm: si está seco, riega hasta que salga agua por los agujeros de drenaje; si está húmedo, espera.",
          "Como referencia, en verano suele ser una vez por semana y en invierno cada 10 a 14 días.",
          "Vacía siempre el plato después de unos minutos: las raíces encharcadas se pudren con rapidez.",
          "Una maceta con buen drenaje y un sustrato suelto (con fibra de coco, corteza o perlita) evita la mayoría de los problemas de riego.",
        ],
      },
      {
        id: "tutor-y-poda",
        heading: "3. Tutor, raíces aéreas y limpieza de hojas",
        paragraphs: [
          "En la naturaleza la monstera trepa por los troncos. En casa puedes imitarlo con un tutor o palo de musgo: al tener donde apoyarse, la planta produce hojas más grandes y con más aberturas con el tiempo.",
          "Las raíces que salen del tallo (raíces aéreas) son normales: no las cortes, guíalas hacia el tutor o hacia el sustrato. Para mantener sus hojas brillantes y que aprovechen mejor la luz, límpialas de vez en cuando con un paño húmedo.",
        ],
        image: "/Web/monstera-adansonii-1-frontal.webp",
        imageAlt: "Monstera Adansonii de hojas perforadas en maceta",
        linkedProductSlug: "monstera-adansonii",
        linkedProductLabel: "Ver Monstera Adansonii",
      },
      {
        id: "problemas-monstera",
        image: "/Web/monstera-adansonii-3-close.webp",
        imageAlt: "Detalle de las hojas de una Monstera Adansonii",
        heading: "4. Hojas amarillas, puntas marrones o sin agujeros: qué significa cada señal",
        paragraphs: [
          "Las hojas te dicen qué necesita la planta. Estas son las señales más comunes y su solución:",
        ],
        bullets: [
          "Hojas amarillas y blandas en la base: exceso de riego. Espacia los riegos y revisa que la maceta drene bien.",
          "Puntas o bordes marrones y secos: ambiente muy seco, corrientes de aire o riegos muy espaciados. Aléjala de ventiladores y mantén un riego regular.",
          "Hojas pequeñas y sin aberturas: falta de luz o de soporte para trepar. Muévela a un lugar más luminoso y ponle un tutor.",
          "Manchas marrones secas en el centro de la hoja: quemadura por sol directo. Retírala de esa ventana o filtra la luz con una cortina.",
          "Una hoja vieja amarilla de vez en cuando: es normal; retírala cuando se seque.",
        ],
        tip: "Abónala una vez al mes en primavera y verano con un fertilizante para plantas de follaje; en invierno puedes pausar el abonado.",
      },
      {
        id: "variedades-monstera",
        heading: "5. ¿Qué variedad de monstera elegir?",
        paragraphs: [
          "La Monstera Adansonii destaca por sus hojas más pequeñas con perforaciones y su porte colgante o trepador, ideal para repisas y estantes. La Monstera Thai Constellation es una variedad variegada, con manchas color crema sobre el verde: es muy buscada por coleccionistas y agradece algo más de luz para no perder su variegación.",
        ],
        image: "/Web/monstera-thai-constellation-3-close.webp",
        imageAlt: "Detalle de la variegación crema de una Monstera Thai Constellation",
      },
    ],
    productsTitle: "Monsteras y plantas similares en Vivero Nativa",
    productsSubtitle:
      "Monsteras y otras aráceas de follaje decorativo con los mismos cuidados básicos, con entrega en Lima y envío a todo el Perú.",
    productSlugs: [
      "monstera-thai-constellation",
      "monstera-adansonii",
      "philodendron-moonlight",
      "syngonium",
    ],
    relatedPostSlugs: ["plantas-de-interior-para-poca-luz", "que-planta-regalar"],
    landingLinks: [
      { label: "Plantas con envío a provincia", path: "/plantas-con-envio-a-provincia" },
      { label: "Vivero en Lurín", path: "/vivero-en-lurin" },
    ],
    faqs: [
      {
        question: "¿Cada cuántos días se riega una monstera?",
        answer:
          "Cuando los primeros 3 a 5 cm del sustrato estén secos: normalmente una vez por semana en verano y cada 10 a 14 días en invierno. Comprueba siempre con el dedo antes de regar y vacía el plato.",
      },
      {
        question: "¿Por qué mi monstera no tiene agujeros en las hojas?",
        answer:
          "Casi siempre por falta de luz o porque la planta aún es joven. Con luz indirecta brillante, un tutor para trepar y abonado mensual, las hojas nuevas van madurando y desarrollando sus aberturas.",
      },
      {
        question: "¿Puedo tener una monstera en un lugar con poca luz?",
        answer:
          "Sobrevive, pero crece lento y con hojas pequeñas. Si tu espacio es oscuro, mira nuestra guía de plantas de interior para poca luz, como la zamioculca, que se adapta mucho mejor.",
      },
      {
        question: "¿La monstera es tóxica para mascotas?",
        answer:
          "Sí, como muchas aráceas contiene cristales de oxalato de calcio que irritan la boca si se mastican. Colócala fuera del alcance de perros, gatos y niños pequeños.",
      },
    ],
    whatsappMessage:
      "Hola, Vivero Nativa. Leí su guía sobre cómo cuidar una monstera y quisiera consultar disponibilidad de monsteras.",
    whatsappCta: "Consultar monsteras por WhatsApp",
    analyticsSource: "blog_monstera",
    chatbotKeywords: [
      "monstera",
      "monsteras",
      "costilla de adan",
      "thai constellation",
      "adansonii",
      "hojas sin agujeros",
    ],
  },
  {
    slug: "como-cuidar-una-orquidea-phalaenopsis",
    quickFacts: [
      { label: "Luz", value: "Indirecta brillante" },
      { label: "Riego", value: "Cada 7 a 10 días" },
      { label: "Sustrato", value: "Corteza" },
      { label: "Clave", value: "Sin agua en el centro" },
    ],
    path: "/blog/como-cuidar-una-orquidea-phalaenopsis",
    shortTitle: "Cómo cuidar una orquídea Phalaenopsis",
    title: "Cómo cuidar una orquídea Phalaenopsis: riego, luz y cómo lograr que vuelva a florecer",
    seoTitle: `Cómo cuidar una orquídea Phalaenopsis | ${vivero.nombre}`,
    seoDescription:
      "Cuidados de la orquídea Phalaenopsis: cada cuántos días regar, qué luz necesita, cómo cortar la vara floral y qué hacer para que vuelva a florecer en casa.",
    excerpt:
      "Riego por inmersión, luz indirecta y un corte a tiempo: lo esencial para que tu orquídea Phalaenopsis dure años y vuelva a dar flores una y otra vez.",
    category: "Cuidados de plantas",
    publishedAt: "2026-12-23",
    publishedLabel: "23 de diciembre de 2026",
    updatedAt: "2026-12-23",
    readTime: "6 min de lectura",
    keywords: [
      "cómo cuidar una orquídea",
      "cuidados orquídea phalaenopsis",
      "cada cuántos días se riega una orquídea",
      "cómo hacer florecer una orquídea",
      "qué hacer cuando se caen las flores de la orquídea",
      "orquídeas en Lima",
    ],
    coverImage: "/Web/orquidea-phalaenopsis-mini-lila-1-frontal.webp",
    coverAlt: "Orquídea Phalaenopsis Mini Lila en flor, disponible en Vivero Nativa",
    intro:
      "La orquídea Phalaenopsis es la orquídea más fácil de mantener en casa y la que más se regala: sus flores duran varias semanas y, con unos cuidados simples, puede volver a florecer año tras año. Lo que la hace especial es que no vive en tierra común, sino en un sustrato de corteza, y por eso se riega de una forma diferente a casi cualquier otra planta de interior.",
    keyTakeaways: [
      "Luz indirecta brillante, sin sol directo: una ventana luminosa con cortina ligera es ideal.",
      "Riega solo cuando el sustrato de corteza esté seco, aproximadamente cada 7 a 10 días, sin dejar agua en el centro de la planta.",
      "Cuando se caen las flores no la botes: corta la vara floral en el punto correcto y volverá a florecer.",
      "Sus raíces verdes y firmes indican que está bien hidratada; las plateadas piden agua.",
    ],
    sections: [
      {
        id: "luz-orquidea",
        heading: "1. Luz: brillante pero nunca directa",
        paragraphs: [
          "La Phalaenopsis crece en la naturaleza sobre los árboles, bajo la copa, por eso necesita mucha claridad pero no sol directo, que quema sus hojas y flores. Una ventana luminosa con cortina ligera es el lugar perfecto.",
          "El color de las hojas te sirve de guía: verde claro y brillante indica que la luz es adecuada, verde muy oscuro señala falta de luz (y menos flores), y un tono rojizo o amarillento indica exceso.",
        ],
        image: "/Web/orquidea-phalaenopsis-grande-fucsia-1-frontal.webp",
        imageAlt: "Orquídea Phalaenopsis Grande Fucsia con flores abiertas",
        linkedProductSlug: "orquidea-phalaenopsis-grande-fucsia",
        linkedProductLabel: "Ver Orquídea Phalaenopsis Grande Fucsia",
      },
      {
        id: "riego-orquidea",
        image: "/Web/orquidea-phalaenopsis-grande-fucsia-3-close.webp",
        imageAlt: "Detalle de las flores de una Orquídea Phalaenopsis",
        heading: "2. Cada cuántos días regar una orquídea",
        paragraphs: [
          "El error más común es regar de más. Sus raíces necesitan respirar, por eso crecen en corteza y no en tierra: se humedecen bien y luego deben secarse.",
        ],
        bullets: [
          "Riega cuando el sustrato esté seco y las raíces visibles se vean plateadas: normalmente cada 7 a 10 días.",
          "Un método sencillo es sumergir la maceta en agua unos 10 a 15 minutos y dejarla escurrir por completo.",
          "Evita que quede agua acumulada en el centro de las hojas o en el plato: favorece la pudrición.",
          "Las raíces verdes y firmes están hidratadas; las raíces plateadas o muy secas piden agua; las marrones y blandas indican exceso de riego.",
          "Usa una maceta transparente con agujeros: te permite ver el estado de las raíces sin sacarla.",
        ],
        tip: "Si dudas entre regar o esperar, espera un par de días más: la orquídea tolera mejor un poco de sequedad que el exceso de agua.",
      },
      {
        id: "volver-a-florecer",
        heading: "3. Cómo lograr que vuelva a florecer",
        paragraphs: [
          "Cuando las flores terminan, la planta no está muerta: está descansando. Lo que hagas con la vara floral (el tallo donde crecieron las flores) determina cómo florecerá la próxima vez.",
        ],
        bullets: [
          "Si la vara sigue verde, córtala con una tijera limpia unos centímetros por encima del segundo o tercer nudo contando desde la base: a menudo brota una vara secundaria con nuevas flores.",
          "Si la vara se seca y se pone amarilla o marrón, córtala a ras de la base.",
          "Mantén la luz indirecta brillante y un riego regular: una planta con hojas sanas y raíces firmes es la que vuelve a florecer.",
          "Una noche algo más fresca que el día suele estimular la nueva vara floral.",
          "Abónala con un fertilizante específico para orquídeas diluido, siguiendo la dosis del envase.",
        ],
        image: "/Web/orquidea-phalaenopsis-mini-lila-4-top.webp",
        imageAlt: "Vista superior de una Orquídea Phalaenopsis Mini Lila con flores lilas",
        linkedProductSlug: "orquidea-phalaenopsis-mini-lila",
        linkedProductLabel: "Ver Orquídea Phalaenopsis Mini Lila",
      },
      {
        id: "problemas-orquidea",
        image: "/Web/orquidea-phalaenopsis-grande-fucsia-2-picado.webp",
        imageAlt: "Orquídea Phalaenopsis con sus hojas y flores",
        heading: "4. Problemas frecuentes: flores que caen y hojas arrugadas",
        paragraphs: [
          "La mayoría de problemas de la Phalaenopsis se resuelven ajustando el riego y la ubicación:",
        ],
        bullets: [
          "Se caen las flores: es normal al final de la floración. Si ocurre antes de tiempo, suele deberse a cambios bruscos de lugar, corrientes de aire o sequedad extrema.",
          "Hojas arrugadas y blandas: sed o raíces dañadas por exceso de agua. Revisa las raíces antes de decidir si regar más o menos.",
          "Una hoja inferior amarilla: es parte natural del ciclo de la planta; retírala cuando esté seca.",
          "Raíces aéreas que salen de la maceta: son normales. No las cortes si están firmes y verdes o plateadas.",
        ],
      },
    ],
    productsTitle: "Orquídeas Phalaenopsis en Vivero Nativa",
    productsSubtitle:
      "Orquídeas listas para regalar o para decorar tu hogar, con entrega en Lima y envío embalado a todo el Perú.",
    productSlugs: ["orquidea-phalaenopsis-mini-lila", "orquidea-phalaenopsis-grande-fucsia"],
    relatedPostSlugs: ["que-planta-regalar", "como-cuidar-un-anturio"],
    landingLinks: [
      { label: "Regalos corporativos con plantas", path: "/regalos-corporativos-con-plantas" },
      { label: "Plantas con envío a provincia", path: "/plantas-con-envio-a-provincia" },
    ],
    faqs: [
      {
        question: "¿Cada cuántos días se riega una orquídea Phalaenopsis?",
        answer:
          "Aproximadamente cada 7 a 10 días, cuando el sustrato de corteza esté seco y las raíces se vean plateadas. Es mejor quedarse corto que regar de más.",
      },
      {
        question: "¿Qué hacer cuando se caen las flores de la orquídea?",
        answer:
          "Es normal. Si la vara floral sigue verde, córtala unos centímetros por encima del segundo o tercer nudo desde la base; si se secó, córtala a ras de la base. Mantén luz indirecta y riego regular para que vuelva a florecer.",
      },
      {
        question: "¿Cuánta luz necesita una orquídea Phalaenopsis?",
        answer:
          "Luz indirecta brillante, como la de una ventana luminosa con cortina ligera. El sol directo quema sus hojas y flores.",
      },
      {
        question: "¿Se puede enviar una orquídea a provincia?",
        answer:
          "Sí. Preparamos cada orquídea con embalaje protector desde nuestro vivero en Lurín y coordinamos el envío a todo el Perú por WhatsApp.",
      },
    ],
    whatsappMessage:
      "Hola, Vivero Nativa. Leí su guía sobre cómo cuidar una orquídea Phalaenopsis y quisiera consultar disponibilidad de orquídeas.",
    whatsappCta: "Consultar orquídeas por WhatsApp",
    analyticsSource: "blog_orquidea",
    chatbotKeywords: [
      "orquidea",
      "orquideas",
      "phalaenopsis",
      "vara floral",
      "se cayeron las flores",
    ],
  },
  {
    slug: "que-planta-regalar",
    quickFacts: [
      { label: "Principiantes", value: "Zamioculca" },
      { label: "Elegante", value: "Orquídea" },
      { label: "Oficina", value: "Peperomia" },
      { label: "Buena suerte", value: "Bambú" },
    ],
    path: "/blog/que-planta-regalar",
    shortTitle: "Qué planta regalar",
    title: "Qué planta regalar: 7 ideas según la persona y la ocasión",
    seoTitle: `Qué planta regalar: 7 ideas para cada ocasión | ${vivero.nombre}`,
    seoDescription:
      "¿Qué planta regalar? 7 ideas fáciles de cuidar para cumpleaños, aniversarios, oficina o nuevos hogares: orquídea, anturio, zamioculca, bambú y más. Envío en Lima y Perú.",
    excerpt:
      "Orquídeas, anturios, zamioculcas, bambú de la suerte y más: cómo elegir la planta ideal según quién la recibe, cuánta luz tiene y cuánto tiempo puede dedicarle.",
    category: "Guías de compra",
    publishedAt: "2026-12-23",
    publishedLabel: "23 de diciembre de 2026",
    updatedAt: "2026-12-23",
    readTime: "5 min de lectura",
    keywords: [
      "qué planta regalar",
      "plantas para regalar",
      "regalar una planta",
      "plantas de regalo Lima",
      "regalos con plantas para oficina",
      "plantas fáciles de cuidar para regalo",
    ],
    coverImage: "/Web/orquidea-phalaenopsis-mini-lila-1-frontal.webp",
    coverAlt: "Orquídea Phalaenopsis Mini Lila lista para regalar, de Vivero Nativa",
    intro:
      "Regalar una planta es un detalle que dura: sigue creciendo, decora y recuerda a quien la regaló. La clave para acertar no es elegir la más bonita, sino la que mejor encaje con la persona: cuánta luz tiene su casa u oficina, cuánto tiempo puede dedicarle y qué estilo le gusta. Estas son nuestras 7 ideas favoritas, todas disponibles en el vivero.",
    keyTakeaways: [
      "Para quien nunca ha tenido plantas: zamioculca, bambú de la suerte o boa, muy resistentes y perdonan olvidos.",
      "Para un regalo elegante o romántico: orquídea Phalaenopsis o anturio, que dan flores durante semanas.",
      "Para la oficina: plantas compactas que toleran poca luz, como la peperomia o el bambú de la suerte.",
      "Pregunta (o averigua) cuánta luz recibe el espacio de destino antes de elegir.",
    ],
    sections: [
      {
        id: "primera-planta",
        heading: "1. Para quien nunca ha tenido una planta: Zamioculca Negra",
        paragraphs: [
          "Si la persona dice que a ella se le mueren todas las plantas, la zamioculca es la respuesta. Sus hojas gruesas y brillantes aguantan semanas sin riego y toleran espacios con poca luz natural, y la variedad negra aporta un toque moderno y elegante.",
          "Solo necesita agua cuando el sustrato esté completamente seco, aproximadamente cada 2 a 3 semanas.",
        ],
        image: "/Web/zamioculca-negra-1-frontal.webp",
        imageAlt: "Zamioculca Negra de hojas oscuras y brillantes en maceta",
        linkedProductSlug: "zamioculca-negra",
        linkedProductLabel: "Ver Zamioculca Negra",
      },
      {
        id: "regalo-elegante",
        heading: "2. Para un regalo elegante: Orquídea Phalaenopsis",
        paragraphs: [
          "La orquídea Phalaenopsis es un clásico para aniversarios, cumpleaños y agradecimientos: sus flores duran varias semanas y, si se cuida bien, vuelve a florecer. Existen versiones compactas, como la Mini Lila, ideales para escritorios y mesas pequeñas, y versiones grandes de colores intensos como la Fucsia.",
          "Si la persona es nueva en orquídeas, acompáñala con nuestra guía de cuidados de la orquídea Phalaenopsis para que sepa regarla desde el primer día.",
        ],
        image: "/Web/orquidea-phalaenopsis-mini-lila-4-top.webp",
        imageAlt: "Orquídea Phalaenopsis Mini Lila vista desde arriba",
        linkedProductSlug: "orquidea-phalaenopsis-mini-lila",
        linkedProductLabel: "Ver Orquídea Phalaenopsis Mini Lila",
      },
      {
        id: "regalo-con-flores",
        heading: "3. Para dar color todo el año: Anturio Rojo",
        paragraphs: [
          "El anturio rojo es un regalo que se nota: sus flores brillantes en forma de corazón duran semanas y su follaje es verde intenso. Es perfecto para San Valentín, aniversarios y para quien tiene una sala luminosa. Necesita luz indirecta y riegos moderados.",
        ],
        image: "/Web/anturio-rojo-1-frontal.webp",
        imageAlt: "Anturio Rojo con flores en forma de corazón",
        linkedProductSlug: "anturio-rojo",
        linkedProductLabel: "Ver Anturio Rojo",
      },
      {
        id: "regalo-oficina",
        heading: "4. Para la oficina o un escritorio: Peperomia Sandía",
        paragraphs: [
          "Para colegas, jefes o clientes conviene una planta pequeña, prolija y que no exija atención. La Peperomia Sandía luce hojas con dibujo de sandía, ocupa muy poco espacio y solo necesita riego cuando el sustrato esté seco, cada 7 a 10 días.",
          "Si necesitas varias unidades para un evento o para tu equipo, revisa nuestra página de regalos corporativos con plantas.",
        ],
        image: "/Web/peperomia-sandia-1-frontal.webp",
        imageAlt: "Peperomia Sandía con hojas de dibujo atigrado en maceta pequeña",
        linkedProductSlug: "peperomia-sandia",
        linkedProductLabel: "Ver Peperomia Sandía",
      },
      {
        id: "regalo-bambu",
        heading: "5. Para desear buena suerte: Bambú de la Suerte",
        paragraphs: [
          "El Bambú de la Suerte es uno de los regalos más populares para inauguraciones, mudanzas y Año Nuevo. Puede mantenerse en agua (cambiándola cada una a dos semanas) o en sustrato ligeramente húmedo y tolera espacios con poca luz.",
        ],
        image: "/Web/bambu-de-la-suerte-1-frontal.webp",
        imageAlt: "Bambú de la Suerte en maceta, símbolo de buenos deseos",
        linkedProductSlug: "bambu-de-la-suerte",
        linkedProductLabel: "Ver Bambú de la Suerte",
      },
      {
        id: "regalo-coleccionista",
        heading: "6. Para quien ya ama las plantas: Monstera Thai Constellation y Calathea Pavo Real",
        paragraphs: [
          "A quien ya tiene su rincón verde hay que sorprenderlo con algo especial. La Monstera Thai Constellation, con su follaje variegado en crema, y la Calathea Pavo Real, de hojas con dibujo de plumas, son piezas muy buscadas por coleccionistas.",
          "Tienen cuidados un poco más específicos (luz indirecta brillante y, en la calathea, sustrato siempre ligeramente húmedo), por eso son mejor para quien ya conoce sus plantas.",
        ],
        image: "/Web/calathea-pavo-real-1-frontal.webp",
        imageAlt: "Calathea Pavo Real con hojas de dibujo decorativo",
        linkedProductSlug: "calathea-pavo-real",
        linkedProductLabel: "Ver Calathea Pavo Real",
      },
      {
        id: "como-entregar",
        image: "/Web/caladium-blanco-1-frontal.webp",
        imageAlt: "Caladium Blanco en maceta, listo para regalar",
        heading: "7. Cómo entregar tu regalo para que dure",
        paragraphs: [
          "Un buen regalo de planta incluye un poco de información. Antes de entregarla ten en cuenta:",
        ],
        bullets: [
          "Menciona qué luz necesita y cada cuánto se riega: una nota breve ayuda mucho.",
          "Si es para provincia, coordina el envío con embalaje protector y avisa a quien lo recibirá para que lo abra pronto.",
          "Consulta si prefiere maceta decorativa: en el vivero puedes combinar la planta con maceta.",
          "Evita dejar la planta dentro del auto o en lugares muy calurosos mientras llegas al evento.",
        ],
        tip: "¿Dudas entre varias opciones? Cuéntanos por WhatsApp o en Nativa Assistant para quién es y dónde la pondrá, y te recomendamos la planta ideal.",
      },
    ],
    productsTitle: "Plantas ideales para regalar",
    productsSubtitle:
      "Todas con foto real, listas para entregar en Lima o enviar embaladas a todo el Perú.",
    productSlugs: [
      "orquidea-phalaenopsis-mini-lila",
      "zamioculca-negra",
      "anturio-rojo",
      "peperomia-sandia",
      "bambu-de-la-suerte",
      "calathea-pavo-real",
      "monstera-thai-constellation",
      "caladium-blanco",
    ],
    relatedPostSlugs: ["como-cuidar-una-orquidea-phalaenopsis", "plantas-de-interior-para-poca-luz"],
    landingLinks: [
      { label: "Regalos corporativos con plantas", path: "/regalos-corporativos-con-plantas" },
      { label: "Plantas con envío a provincia", path: "/plantas-con-envio-a-provincia" },
    ],
    faqs: [
      {
        question: "¿Qué planta es mejor para regalar a alguien que no sabe de plantas?",
        answer:
          "La Zamioculca (verde o negra) y el Bambú de la Suerte: toleran olvidos de riego y espacios con poca luz, por lo que son muy difíciles de matar.",
      },
      {
        question: "¿Qué planta regalar para un aniversario o cumpleaños?",
        answer:
          "Una orquídea Phalaenopsis o un anturio rojo: dan flores durante varias semanas y son un detalle elegante. Las dos agradecen luz indirecta brillante.",
      },
      {
        question: "¿Qué plantas se pueden regalar para la oficina?",
        answer:
          "Plantas compactas y resistentes como la Peperomia, el Bambú de la Suerte o la Zamioculca. Para pedidos para empresas o eventos, escríbenos y cotizamos por cantidad.",
      },
      {
        question: "¿Envían plantas de regalo a provincia?",
        answer:
          "Sí, con embalaje protector desde nuestro vivero en Lurín, Lima, hacia todo el Perú. Coordina tu envío por WhatsApp indicando la ciudad.",
      },
    ],
    whatsappMessage:
      "Hola, Vivero Nativa. Leí su guía de qué planta regalar y quisiera recomendación para un regalo.",
    whatsappCta: "Pedir recomendación de regalo",
    analyticsSource: "blog_regalo",
    chatbotKeywords: [
      "regalo",
      "regalar",
      "obsequio",
      "cumpleanos",
      "aniversario",
      "que planta regalar",
    ],
  },
  {
    slug: "como-cuidar-un-anturio",
    quickFacts: [
      { label: "Luz", value: "Indirecta brillante" },
      { label: "Riego", value: "Cada 3 a 8 días" },
      { label: "Sustrato", value: "Suelto y aireado" },
      { label: "Abono", value: "1 vez al mes" },
    ],
    path: "/blog/como-cuidar-un-anturio",
    shortTitle: "Cómo cuidar un anturio",
    title: "Cómo cuidar un anturio en casa: guía completa de riego, luz y floración",
    seoTitle: `Cómo cuidar un anturio: luz, riego y floración | ${vivero.nombre}`,
    seoDescription:
      "Cómo cuidar un anturio (Anthurium) paso a paso: luz indirecta, cada cuántos días regar, sustrato aireado, cómo hacerlo florecer y qué hacer si tiene hojas amarillas.",
    excerpt:
      "Todo lo que necesitas saber para que tu anturio mantenga hojas brillantes y flores duraderas todo el año: luz, frecuencia de riego, sustrato ideal y solución a las hojas amarillas.",
    category: "Cuidados de plantas",
    publishedAt: "2026-12-06",
    publishedLabel: "6 de diciembre de 2026",
    updatedAt: "2026-12-23",
    readTime: "5 min de lectura",
    keywords: [
      "cómo cuidar un anturio",
      "cuidados del anturio",
      "anturio hojas amarillas",
      "cada cuántos días se riega un anturio",
      "cómo hacer florecer un anturio",
      "anturios en Lima",
    ],
    coverImage: "/Web/anturio-rojo-1-frontal.webp",
    coverAlt: "Anturio Rojo con flores brillantes en maceta blanca de Vivero Nativa",
    intro:
      "El anturio (Anthurium andraeanum) es una de las plantas de interior más elegidas en Lima y todo el Perú por sus flores brillantes en forma de corazón, que duran semanas en la planta. Aunque parece delicado, es originario de selvas tropicales húmedas y resulta muy agradecido cuando respetas cuatro claves simples: luz indirecta, sustrato aireado, riego sin encharcar y un buen abonado.",
    keyTakeaways: [
      "Luz indirecta brillante cerca de una ventana, nunca sol directo fuerte.",
      "Riega cuando los primeros 2 a 3 cm del sustrato estén secos y escurre siempre el exceso.",
      "Usa un sustrato suelto y aireado para que sus raíces respiren sin pudrirse.",
      "Para estimular nuevas flores, asegúrale buena luz y abono mensual para anturios.",
    ],
    sections: [
      {
        id: "luz-anturio",
        heading: "1. Iluminación: la clave para que vuelva a florecer",
        paragraphs: [
          "El anturio necesita abundante luz natural, pero siempre indirecta. Ubícalo cerca de una ventana luminosa con cortina ligera o en una sala bien iluminada donde no reciba sol directo del mediodía.",
          "Si recibe sol directo, sus hojas y flores desarrollan manchas marrones y secas por quemadura. Por el contrario, si vive en un rincón muy oscuro, sobrevivirá con hojas verdes pero dejará de producir flores nuevas.",
        ],
        tip: "Si notas que tu anturio está sano pero hace meses no saca flores, acercarlo un poco más a una ventana luminosa suele ser el cambio más efectivo.",
        image: "/Web/anturio-rojo-2-picado.webp",
        imageAlt: "Vista superior de hojas y flores de Anturio Rojo cultivado en Vivero Nativa",
        linkedProductSlug: "anturio-rojo",
        linkedProductLabel: "Ver Anturio Rojo en catálogo",
      },
      {
        id: "riego-anturio",
        image: "/Web/anturio-rojo-4-top.webp",
        imageAlt: "Anturio Rojo visto desde arriba, con el sustrato a la vista",
        heading: "2. Riego correcto en verano e invierno",
        paragraphs: [
          "El error más frecuente con los anturios es regar de más. Sus raíces carnosas necesitan humedad ligera, pero se pudren rápido si permanecen encharcadas.",
          "Antes de regar, introduce el dedo unos 2 a 3 cm en el sustrato: si se siente seco, es momento de regar; si aún está húmedo, espera un par de días más.",
        ],
        bullets: [
          "En verano o días cálidos: aproximadamente cada 3 a 4 días (unas dos veces por semana según ventilación).",
          "En invierno o días frescos: aproximadamente cada 6 a 8 días.",
          "Si usas plato debajo de la maceta, vacía el agua sobrante después de 10 minutos para evitar que las raíces queden sumergidas.",
          "Limpia el polvo de sus hojas con un paño húmedo suave para que aprovechen mejor la luz y mantengan su brillo natural.",
        ],
      },
      {
        id: "sustrato-y-abono",
        heading: "3. Sustrato aireado y fertilización para flores intensas",
        paragraphs: [
          "En la naturaleza, muchos anturios crecen sobre troncos y materia orgánica muy suelta, por eso necesitan un sustrato poroso y con excelente drenaje (mezclas con fibra de coco, corteza o perlita) en lugar de tierra compacta de jardín.",
          "Durante la primavera y el verano, aplicar un fertilizante específico para anturios o plantas con flor una vez al mes ayuda a que produzca espatas grandes y de color intenso. Además, cuando una flor se seque por completo, córtala desde la base del tallo con una tijera limpia para que la planta concentre su energía en nuevos brotes.",
        ],
        image: "/Web/anturio-rosado-1-frontal.webp",
        imageAlt: "Anturio Rosado con flores en forma de corazón en maceta",
        linkedProductSlug: "anturio-rosado",
        linkedProductLabel: "Ver Anturio Rosado en catálogo",
      },
      {
        id: "hojas-amarillas",
        heading: "4. ¿Por qué mi anturio tiene hojas amarillas?",
        paragraphs: [
          "Las hojas amarillas son la señal más clara de que algo en el entorno necesita ajustarse. Observar qué hojas cambian de color te ayudará a identificar la causa rápidamente:",
        ],
        bullets: [
          "Exceso de riego (causa principal): las hojas más bajas se tornan amarillas y blandas, y el sustrato sigue mojado varios días. Espacia los riegos y verifica que la maceta drene bien.",
          "Falta de luz: amarillamiento gradual con tallos débiles y sin flores. Muévelo a un punto más iluminado sin sol directo.",
          "Falta de nutrientes: hojas nuevas pálidas o más pequeñas. Retoma el abonado mensual con fertilizante para anturios.",
          "Corrientes de aire o ambiente muy seco: puntas y bordes amarillos o secos. Aléjalo de ventiladores o corrientes fuertes y evita mojar directamente las flores al rociar.",
          "Renovación natural: si solo amarillea una hoja vieja en la base de vez en cuando y el resto está firme, es parte normal de su crecimiento; retírala cuando se seque.",
        ],
        tip: "¿Buscas un anturio diferente para tu colección? También existen anturios de follaje aterciopelado como el Anturio Magnífico, que destacan por sus hojas grandes con nervaduras plateadas.",
        image: "/Web/anturio-magnifico-1-frontal.webp",
        imageAlt: "Anturio Magnífico de follaje aterciopelado y nervaduras plateadas",
        linkedProductSlug: "anturio-magnifico",
        linkedProductLabel: "Ver Anturio Magnífico en catálogo",
      },
    ],
    productsTitle: "Anturios disponibles en Vivero Nativa",
    productsSubtitle:
      "Elige tu color favorito o consúltanos por sustrato y fertilizante especializado para anturios.",
    productSlugs: ["anturio-rojo", "anturio-rosado", "anturio-amarillo", "anturio-magnifico"],
    relatedSupplySlugs: ["sustrato-para-anturios", "fertilizante-anturio"],
    relatedPostSlugs: ["plantas-de-interior-para-poca-luz", "que-planta-regalar"],
    landingLinks: [
      { label: "Plantas con envío a provincia", path: "/plantas-con-envio-a-provincia" },
      { label: "Vivero en Lurín", path: "/vivero-en-lurin" },
    ],
    faqs: [
      {
        question: "¿Cada cuántos días se riega un anturio en Lima?",
        answer:
          "Como referencia, cada 3 a 4 días en verano y cada 6 a 8 días en invierno, siempre comprobando primero que la capa superficial del sustrato esté seca y sin dejar agua acumulada en el plato.",
      },
      {
        question: "¿Por qué mi anturio tiene hojas verdes pero no da flores?",
        answer:
          "Las dos causas más habituales son falta de luz indirecta brillante o falta de nutrientes. Ubícalo cerca de una ventana luminosa (sin sol directo) y abona una vez al mes con fertilizante para anturios.",
      },
      {
        question: "¿Qué sustrato necesita un anturio?",
        answer:
          "Necesita un sustrato ligero, aireado y de muy buen drenaje para que sus raíces respiren. En nuestro catálogo contamos con Sustrato para Anturios ya preparado.",
      },
      {
        question: "¿Puedo tener un anturio en exterior?",
        answer:
          "Solo en terrazas o patios sombreados y protegidos del sol directo y del viento fuerte. En interiores luminosos suele lucir mucho mejor y conservar sus flores por más semanas.",
      },
    ],
    whatsappMessage:
      "Hola, Vivero Nativa. Leí su guía sobre cómo cuidar un anturio y quisiera consultar disponibilidad de anturios y sustrato.",
    whatsappCta: "Consultar anturios por WhatsApp",
    analyticsSource: "blog_anturio",
    chatbotKeywords: ["anturio", "anturios", "anthurium", "floracion", "hojas amarillas"],
  },
  {
    slug: "plantas-de-interior-para-poca-luz",
    quickFacts: [
      { label: "Luz", value: "Poca, nunca cero" },
      { label: "Riego", value: "Muy espaciado" },
      { label: "Más resistente", value: "Zamioculca" },
      { label: "Dificultad", value: "Muy fácil" },
    ],
    path: "/blog/plantas-de-interior-para-poca-luz",
    shortTitle: "Plantas de interior para poca luz",
    title: "Plantas de interior para poca luz: las mejores opciones para tu casa u oficina",
    seoTitle: `Plantas de interior para poca luz en Lima | ${vivero.nombre}`,
    seoDescription:
      "Las mejores plantas de interior para poca luz: zamioculca, aglaonema, boa, lengua de suegra y bambú de la suerte. Cuánto regarlas y cuáles elegir para casa u oficina.",
    excerpt:
      "¿Tu sala, dormitorio u oficina recibe poca luz natural? Conoce las plantas más resistentes que sí se adaptan a espacios con menor claridad y cómo regarlas sin equivocarte.",
    category: "Guías de compra",
    publishedAt: "2026-12-06",
    publishedLabel: "6 de diciembre de 2026",
    updatedAt: "2026-12-23",
    readTime: "6 min de lectura",
    keywords: [
      "plantas de interior para poca luz",
      "plantas para oficina",
      "plantas sin ventana",
      "plantas que no necesitan sol",
      "zamioculca cuidados",
      "plantas resistentes para departamento",
    ],
    coverImage: "/Web/zamioculca-verde-1-frontal.webp",
    coverAlt: "Zamioculca Verde de hojas brillantes en maceta blanca de Vivero Nativa",
    intro:
      "Muchas personas creen que si su departamento u oficina no tiene grandes ventanales no pueden tener plantas naturales. Aunque ninguna planta vive en oscuridad total, sí existen especies muy nobles que toleran rincones con poca luz natural y requieren muy poco mantenimiento. Aquí reunimos nuestras favoritas del vivero y las reglas clave para mantenerlas siempre verdes.",
    keyTakeaways: [
      "Ninguna planta vive en oscuridad absoluta: necesitan al menos claridad natural indirecta o buena iluminación ambiental.",
      "Con menos luz la planta consume menos agua: el secreto número uno es espaciar los riegos.",
      "Zamioculca, Aglaonema, Boa (Pothos) y Lengua de Suegra son las más confiables para empezar.",
      "Limpiar el polvo de sus hojas ayuda a que aprovechen cada rayo de luz disponible.",
    ],
    sections: [
      {
        id: "zamioculca",
        heading: "1. Zamioculca (verde o negra): casi indestructible",
        paragraphs: [
          "La Zamioculca (Zamioculcas zamiifolia) encabeza cualquier lista de plantas para poca luz. Sus hojas gruesas y brillantes mantienen un aspecto impecable en salas, pasillos luminosos y escritorios de oficina.",
          "Gracias a sus raíces gruesas que almacenan agua, tolera olvidos de riego mejor que casi cualquier otra especie: riégala solo cuando el sustrato esté completamente seco (cada 2 a 3 semanas). El único cuidado crítico es no regarla en exceso.",
        ],
        image: "/Web/zamioculca-negra-1-frontal.webp",
        imageAlt: "Zamioculca Negra de hojas oscuras brillantes de Vivero Nativa",
        linkedProductSlug: "zamioculca-negra",
        linkedProductLabel: "Ver Zamioculca Negra en catálogo",
      },
      {
        id: "aglaonema",
        heading: "2. Aglaonema: color y elegancia en semisombra",
        paragraphs: [
          "Si buscas una planta resistente que aporte textura y color sin exigir mucha luz, la Aglaonema es ideal. Las variedades de hojas verdes jaspeadas toleran muy bien espacios de baja claridad, mientras que las de tonos rosados o blancos agradecen algo más de luz indirecta para conservar su intensidad.",
          "Déjala secar los primeros 2 a 3 cm de tierra entre riegos (aproximadamente cada 5 a 7 días en verano y cada 10 a 12 en invierno) y evita el sol directo.",
        ],
        image: "/Web/aglaonema-verde-hoja-normal-1-frontal.webp",
        imageAlt: "Aglaonema Verde Hoja Normal en maceta",
        linkedProductSlug: "aglaonema-verde-hoja-normal",
        linkedProductLabel: "Ver Aglaonema Verde en catálogo",
      },
      {
        id: "boa-pothos",
        heading: "3. Boa o Pothos: colgante, noble y de rápido crecimiento",
        paragraphs: [
          "La Boa (Epipremnum aureum) es una de las plantas colgantes más agradecidas para muebles altos, repisas y oficinas. Se adapta con facilidad a luz indirecta media o baja; ten en cuenta únicamente que, con menos luz, las variedades jaspeadas pueden volverse un poco más verdes.",
          "Riega cuando la mitad superior del sustrato esté seca (alrededor de una vez por semana). Si olvidas regarla, sus hojas se inclinan ligeramente para avisarte y se recuperan rápido tras el riego.",
        ],
        image: "/Web/boa-dorada-1-frontal.webp",
        imageAlt: "Boa Dorada colgante con hojas verdes y vetas doradas",
        linkedProductSlug: "boa-dorada",
        linkedProductLabel: "Ver Boa Dorada en catálogo",
      },
      {
        id: "lengua-de-suegra",
        heading: "4. Lengua de Suegra y Bambú de la Suerte: compactas y prácticas",
        paragraphs: [
          "La Lengua de Suegra (Sansevieria / Dracaena trifasciata) destaca por su porte vertical que ocupa poco espacio en el suelo o sobre una mesa. Tolera rincones con poca claridad y requiere riegos muy espaciados, dejando secar completamente la tierra antes de volver a regar.",
          "Por su parte, el Bambú de la Suerte se adapta muy bien a escritorios y ambientes interiores con poca luz: puede mantenerse en agua (cambiándola cada 1 a 2 semanas con agua reposada) o en sustrato ligeramente húmedo.",
        ],
        image: "/Web/bambu-de-la-suerte-1-frontal.webp",
        imageAlt: "Bambú de la Suerte en maceta",
        linkedProductSlug: "lengua-de-suegra",
        linkedProductLabel: "Ver Lengua de Suegra en catálogo",
      },
      {
        id: "reglas-poca-luz",
        image: "/Web/zamioculca-verde-2-picado.webp",
        imageAlt: "Hojas brillantes de una Zamioculca Verde",
        heading: "3 reglas de oro para cuidar plantas en espacios con poca luz",
        paragraphs: [
          "Adaptar una planta a un ambiente con menor claridad es mucho más fácil si ajustas tus rutinas de cuidado a su ritmo de crecimiento más lento:",
        ],
        bullets: [
          "Riega menos de lo habitual: con menos luz la tierra tarda más en secarse. Comprueba siempre la humedad con el dedo antes de añadir agua.",
          "Usa macetas con buen drenaje: nunca dejes agua estancada en el plato inferior, ya que el exceso de humedad es la causa principal de pérdida en interiores.",
          "Limpia las hojas y gira la maceta: pasa un paño húmedo suave cada par de semanas para retirar el polvo y gira la planta un cuarto de vuelta para que crezca pareja.",
        ],
        tip: "¿No sabes si tu rincón tiene suficiente claridad? Escríbenos por WhatsApp o usa nuestro asistente virtual Nativa Assistant para recomendarte la planta ideal según tu espacio.",
      },
    ],
    productsTitle: "Plantas recomendadas para poca luz en nuestro catálogo",
    productsSubtitle:
      "Todas son especies reales disponibles en Vivero Nativa, con entrega en Lima y envío a todo el Perú.",
    productSlugs: [
      "zamioculca-verde",
      "zamioculca-negra",
      "aglaonema-verde-hoja-normal",
      "boa-dorada",
      "lengua-de-suegra",
      "bambu-de-la-suerte",
      "dieffenbachia",
      "cuna-de-moises-variegado",
    ],
    relatedPostSlugs: ["como-cuidar-una-monstera", "que-planta-regalar"],
    landingLinks: [
      { label: "Regalos corporativos con plantas", path: "/regalos-corporativos-con-plantas" },
      { label: "Plantas con envío a provincia", path: "/plantas-con-envio-a-provincia" },
    ],
    faqs: [
      {
        question: "¿Qué planta sobrevive en un cuarto u oficina sin ventanas?",
        answer:
          "Ninguna planta natural vive en oscuridad total, pero si el espacio cuenta con claridad indirecta desde otra habitación o buena luz artificial durante varias horas al día, la Zamioculca, la Lengua de Suegra y el Bambú de la Suerte son las que mejor se adaptan.",
      },
      {
        question: "¿Cuál es la planta de poca luz más fácil para principiantes?",
        answer:
          "La Zamioculca y la Lengua de Suegra son las más tolerantes a olvidos de riego y baja claridad. Si prefieres una planta colgante, la Boa (Pothos) es la opción más noble.",
      },
      {
        question: "¿Por qué se pudren más rápido las plantas en lugares con poca luz?",
        answer:
          "Porque al recibir menos luz hacen fotosíntesis más despacio y consumen menos agua. Si se riegan con la misma frecuencia que una planta junto a la ventana, el sustrato permanece encharcado y daña las raíces.",
      },
      {
        question: "¿Hacen envíos de estas plantas resistentes a provincia?",
        answer:
          "Sí, preparamos cada planta con embalaje protector desde nuestro vivero en Lurín (Lima) y coordinamos el envío a todo el Perú por WhatsApp.",
      },
    ],
    whatsappMessage:
      "Hola, Vivero Nativa. Leí su guía de plantas de interior para poca luz y quisiera recomendación para mi espacio.",
    whatsappCta: "Pedir recomendación por WhatsApp",
    analyticsSource: "blog_poca_luz",
    chatbotKeywords: [
      "poca luz",
      "sombra",
      "oscuro",
      "oficina",
      "sin ventana",
      "zamioculca",
      "lengua de suegra",
    ],
  },
];

export function findBlogPost(slug: string | undefined): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
