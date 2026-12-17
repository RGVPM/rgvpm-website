import type { IconName } from "@/components/Icon";
import { BUILD_FEE, PLANS, PLANS_WITH_AD_SPEND, WEBSITE_ONLY, canonical, planPrice, type PlanId } from "@/lib/site";

/**
 * Spanish pages (phase 1): the /es hub, /es/precios and /es/diseno-de-paginas-web.
 * Phase 2 (2026-12-07): /es/marketing-para-med-spas (copy in lib/bilingualMedspa.ts).
 * Each has an English twin; ES_ALTERNATES feeds hreflang on both sides.
 * Prices are never typed here: they come from PLANS / WEBSITE_ONLY / BUILD_FEE in lib/site.ts.
 */

export const ES_PATHS = {
  hub: "/es",
  precios: "/es/precios",
  diseno: "/es/diseno-de-paginas-web",
  medspa: "/es/marketing-para-med-spas",
} as const;

/** English twin of each Spanish page. */
const EN_TWIN: Record<string, string> = {
  [ES_PATHS.hub]: "/",
  [ES_PATHS.precios]: "/pricing",
  [ES_PATHS.diseno]: "/services/website-design",
  [ES_PATHS.medspa]: "/bilingual-med-spa-marketing",
};

/**
 * hreflang set for one page pair. Pass either the Spanish or the English path;
 * both pages emit the same set, which is what Google expects.
 */
export function esAlternates(path: string) {
  const esPath = EN_TWIN[path] ? path : Object.keys(EN_TWIN).find((k) => EN_TWIN[k] === path);
  if (!esPath) throw new Error(`No Spanish twin for ${path}`);
  const en = canonical(EN_TWIN[esPath]);
  return { en, es: canonical(esPath), "x-default": en };
}

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Spanish form of ENTITY_LINE in lib/site.ts (med spa positioning, 2026-11-22). */
export const ES_ENTITY =
  "RGV Performance Marketing es una agencia de IA y marketing para med spas y clínicas de estética, con sede en Harlingen, Texas, que atiende a clínicas en todo Estados Unidos.";

/**
 * Spanish plan cards, in the same order as /pricing (owner-approved 2026-12-17).
 * Plan names stay in English: they are brand names. Price, id and Best value come
 * from PLANS; only the words are translated here.
 */
const ES_PLAN_COPY: Record<PlanId, { job: string; tagline: string; bullets: string[]; youDo: string }> = {
  foundation: {
    job: "Construimos su base",
    tagline: "El sistema de marketing que crece con usted.",
    bullets: [
      "Un sitio web que convierte visitas en citas (lo hacemos, lo alojamos y lo mantenemos funcionando)",
      "Su página de Google lista para que la gente cerca lo encuentre (Perfil de Negocio de Google + SEO local)",
      "Todos sus prospectos en una sola bandeja, con textos y correos que les dan seguimiento por usted",
      "Los videos de su celular convertidos en reels que la gente se detiene a ver (1 reel por semana; usted graba, nosotros editamos)",
    ],
    youDo: "Atender su spa y grabar unos cuantos videos.",
  },
  waitlist: {
    job: "Le traemos pacientes nuevos",
    tagline: "Todo lo de The Foundation, más anuncios que llenan su agenda.",
    bullets: [
      "Todo lo de The Foundation",
      "Anuncios en Facebook e Instagram, o en Google: nosotros los hacemos y los manejamos",
      "Anuncios nuevos cada mes para que nunca se vean viejos",
      "Damos seguimiento a cada prospecto hasta que reserve su cita",
      "Un reporte cada mes que muestra qué anuncios trajeron pacientes que pagaron",
    ],
    youDo: "Atender a los pacientes nuevos.",
  },
  department: {
    job: "Manejamos todo su marketing",
    tagline: "Todo un equipo de marketing por menos de lo que cuesta contratar a una persona.",
    bullets: [
      "Todo lo de The Waitlist",
      "Anuncios en Facebook, Instagram Y Google",
      "Manejo de redes sociales: planeamos, publicamos y contestamos sus mensajes en horario de oficina",
      "Una llamada de estrategia cada 2 semanas",
    ],
    youDo: "Nada. Nosotros nos encargamos de todo.",
  },
};

export const ES_PLANS = PLANS.map((p) => ({
  id: p.id,
  name: p.name,
  price: p.price,
  adSpend: PLANS_WITH_AD_SPEND.includes(p.id),
  bestValue: "bestValue" in p && p.bestValue,
  ...ES_PLAN_COPY[p.id],
}));

/** Website only: a line under the plans, not a card. The only thing with a build fee. */
export const ES_WEBSITE_ONLY = {
  name: "Solo sitio web",
  price: WEBSITE_ONLY.price,
  buildFee: BUILD_FEE,
  text: "Un sitio web a la medida que diseñamos, alojamos y mantenemos por usted, más una bandeja para todos sus prospectos.",
};

/** Lowest monthly price on the site (Website only), for "desde" lines. */
export const ES_FROM_PRICE = WEBSITE_ONLY.price;

/** "The Foundation ($899 al mes), The Waitlist ($2,297 al mes más inversión en anuncios) y ..." */
const ES_PLAN_ITEMS = ES_PLANS.map((p) => `${p.name} (${money(p.price)} al mes${p.adSpend ? " más inversión en anuncios" : ""})`);
const ES_PLAN_LIST = `${ES_PLAN_ITEMS.slice(0, -1).join(", ")} y ${ES_PLAN_ITEMS[ES_PLAN_ITEMS.length - 1]}`;

/** Spanish form of PLAN_DIFFERENCE in lib/site.ts. */
export const ES_PLAN_DIFFERENCE =
  "The Foundation = construimos su base de marketing. The Waitlist = le traemos pacientes nuevos. The Marketing Department = manejamos todo su marketing.";

/** Spanish form of UPGRADE_LINE, computed so it stays right if a price changes. */
export const ES_UPGRADE_LINE = `Por ${money(planPrice("department") - planPrice("waitlist"))} más que The Waitlist, también tiene anuncios en Google y nosotros nos encargamos de sus redes sociales.`;

/* --------------------------------- hub --------------------------------- */

export const ES_HUB = {
  metaTitle: "Agencia de Marketing Digital en el Valle | RGV Performance Marketing",
  metaDescription: `Agencia de marketing digital e IA en Harlingen, TX: sitios web, Google, SEO local, anuncios y seguimiento automático, en español e inglés. Desde ${money(ES_FROM_PRICE)} al mes.`,
  eyebrow: "En español · Harlingen, TX",
  h1: "Agencia de Marketing Digital en el Valle del Río Grande",
  heroSub:
    "Su sitio web, su Perfil de Google, SEO, anuncios y seguimiento a cada cliente, manejados por un solo equipo con sede en Harlingen. Mes a mes, sin contratos largos.",
};

export const ES_HUB_INTRO = {
  heading: "¿Qué hace una agencia de marketing digital por su negocio?",
  answer:
    "Una agencia de marketing digital hace que su negocio aparezca cuando la gente busca lo que usted vende, en Google, en Google Maps y en las respuestas de IA, y que cada llamada o mensaje reciba respuesta rápida. En el Valle eso significa hacerlo en inglés y en español.",
  body: [
    "La mayoría de los dueños tienen algunas de esas piezas, hechas por distintas personas en distintos momentos, sin nadie que vea cómo funcionan juntas. Nosotros las manejamos como un solo programa y le reportamos cada mes lo que importa: llamadas, prospectos y citas.",
    ES_ENTITY,
  ],
};

export const ES_HUB_SERVICES: { icon: IconName; title: string; text: string; href: string }[] = [
  { icon: "globe", title: "Diseño de páginas web", text: "Un sitio rápido y hecho para el celular, en inglés, español o ambos. Listo en 8 a 10 días.", href: ES_PATHS.diseno },
  { icon: "search", title: "SEO local", text: "Páginas por ciudad y por servicio, y contenido mensual para las búsquedas que hacen sus clientes.", href: "/services/local-seo" },
  { icon: "target", title: "Perfil de Negocio de Google", text: "Categorías, fotos, publicaciones y reseñas, para competir por los primeros lugares del mapa.", href: "/services/google-business-profile" },
  { icon: "megaphone", title: "Anuncios en Google y Meta", text: "Llamadas desde ya mientras el SEO crece. Google o Meta le cobran la inversión directamente.", href: "/services/paid-advertising" },
  { icon: "chat", title: "Seguimiento a prospectos", text: "Cada llamada, formulario y mensaje en una sola bandeja, con respuestas y recordatorios automáticos.", href: "/services/lead-management" },
  { icon: "cpu", title: "Automatización con IA", text: "IA que contesta fuera de horario y mantiene el seguimiento mientras usted trabaja.", href: "/services/ai-implementation" },
];

export const ES_HUB_WHY = {
  heading: "Por qué el español importa en el Valle",
  intro: "Muchos de sus clientes buscan en español, sobre todo desde el celular. Un plan hecho solo en inglés deja esas búsquedas a la competencia.",
  points: [
    { title: "Las búsquedas en español son otras búsquedas", text: "\"Diseño de páginas web en McAllen\" y \"web design McAllen\" son dos búsquedas distintas para Google. Si su sitio solo está en inglés, no compite por la segunda." },
    { title: "Clientes de los dos lados de la frontera", text: "McAllen y Brownsville reciben clientes de Reynosa, Matamoros y Monterrey que buscan en español. Páginas en español les dicen que usted los atiende." },
    { title: "El mapa también cuenta", text: "Su Perfil de Negocio de Google puede tener publicaciones y respuestas a reseñas en español, para que el cliente que busca en español vea que usted le habla en su idioma." },
    { title: "Una sola marca en los dos idiomas", text: "Hacemos su sitio, su contenido de Google y sus anuncios en inglés y en español con el mismo mensaje, para que su negocio se vea igual de profesional en los dos." },
  ],
};

export const ES_HUB_STEPS = [
  { title: "Llamada de estrategia gratis", text: "Revisamos su sitio, su Perfil de Google y lo que buscan sus clientes, y le decimos qué arreglaríamos primero." },
  { title: "Construimos la base", text: "Primero quedan listos su sitio web, su Perfil de Google, la medición y la bandeja de prospectos, para que cada cliente llegue a un solo lugar." },
  { title: "Crecemos con usted", text: "Si su plan trae anuncios o redes sociales, los ponemos en marcha y le mostramos qué está funcionando." },
];

export const ES_HUB_FAQS = [
  { q: "¿Cuánto cuesta el marketing digital en el Valle?", a: `Tenemos tres planes: ${ES_PLAN_LIST}. Todos son mes a mes, sin contratos y sin cargos de instalación. Si solo necesita un sitio web, cuesta ${money(ES_WEBSITE_ONLY.price)} al mes más un cargo único de construcción de ${money(BUILD_FEE)}. Google y Meta le cobran la inversión en anuncios directamente. Todos los precios están en nuestra página de precios.` },
  { q: "¿Pueden hacer mi sitio web y mis anuncios en español?", a: "Sí. Hacemos su sitio web, su contenido de Google y sus anuncios en inglés y en español." },
  { q: "¿Están en el Valle de verdad?", a: "Sí. Nuestro equipo está en Harlingen, Texas. Podemos vernos en persona o hablar por teléfono o video, lo que le quede mejor." },
  { q: "¿Garantizan el primer lugar en Google?", a: "No. Nadie controla Google, y una agencia que garantiza un lugar o un número de clientes está adivinando. Nos comprometemos con el trabajo y cada mes le mostramos lo que trajo." },
  { q: "¿Cuánto tarda en verse resultados?", a: "Los anuncios pueden traer prospectos desde la primera semana. El SEO local normalmente toma de 60 a 90 días en mostrar avance real y después sigue creciendo." },
  { q: "¿Trabajan solo con negocios del Valle?", a: "No. Estamos en Harlingen y atendemos a todo el Valle del Río Grande, y también trabajamos con negocios en todo Estados Unidos." },
];

/* ------------------------------- precios ------------------------------- */

export const ES_PRECIOS = {
  metaTitle: "Precios de Marketing Digital | RGV Performance Marketing",
  metaDescription: `Tres planes de marketing, mes a mes: ${ES_PLANS.map((p) => `${p.name} ${money(p.price)}`).join(", ")} al mes. Sin contratos ni cargos de instalación. La inversión en anuncios va aparte.`,
  eyebrow: "Precios y planes",
  h1: "Precios de Marketing Digital, Claros y Mes a Mes",
  heroSub: "Tres planes. Cada uno hace un solo trabajo. Mes a mes, sin contratos y sin cargos ocultos.",
  proof: ["3 planes, mes a mes", "Sin contratos", "Sin cargos de instalación", "Google y Meta cobran sus anuncios"],
};

export const ES_PRECIOS_INTRO = {
  heading: "¿Cuánto cuesta una agencia de marketing digital?",
  answer: `Con nosotros hay tres planes y cada uno hace un solo trabajo: ${ES_PLAN_LIST}. ${ES_PLAN_DIFFERENCE} Si solo necesita un sitio web, cuesta ${money(ES_WEBSITE_ONLY.price)} al mes.`,
};

export const ES_PRECIOS_FAQS = [
  { q: "¿Cómo funcionan sus precios?", a: `Tenemos tres planes: ${ES_PLAN_LIST}. Cada plan hace un solo trabajo. ${ES_PLAN_DIFFERENCE}` },
  { q: "¿Cuál es la diferencia entre The Waitlist y The Marketing Department?", a: `${ES_UPGRADE_LINE} También tiene una llamada de estrategia cada 2 semanas.` },
  { q: "¿Hay un cargo de construcción?", a: `Solo si contrata el sitio web solo: ${money(ES_WEBSITE_ONLY.price)} al mes más un cargo único de construcción de ${money(BUILD_FEE)}. Los tres planes no tienen cargos de instalación ni de construcción.` },
  { q: "¿Tengo que firmar un contrato largo?", a: "No. Todos los planes son mes a mes. Puede subir o bajar de plan cualquier mes." },
  { q: "¿La inversión en anuncios está incluida?", a: "No. The Waitlist y The Marketing Department incluyen hacer y manejar sus anuncios. La inversión en anuncios la paga usted: Google y Meta le cobran directamente." },
  { q: "¿El seguimiento por texto y correo está incluido?", a: "Sí, en los tres planes. Todos sus prospectos llegan a una sola bandeja, y los textos y correos les dan seguimiento por usted." },
  { q: "Ya soy cliente. ¿Cambia mi plan?", a: "No. Su plan y su precio se quedan igual." },
];

/* ------------------------------- diseño -------------------------------- */

export const ES_DISENO = {
  metaTitle: "Diseño de Páginas Web en el Valle | RGV Performance Marketing",
  metaDescription: `Diseño de páginas web en el Valle: sitios rápidos para el celular, en español e inglés, con SEO y formularios. Listos en 8 a 10 días, desde ${money(ES_FROM_PRICE)} al mes.`,
  eyebrow: "Diseño de páginas web",
  h1: "Diseño de Páginas Web en el Valle del Río Grande",
  heroSub: "Sitios web rápidos, hechos para el celular y en español o inglés, pensados para traerle clientes y no solo para verse bonitos.",
  primaryKeyword: "diseño de páginas web",
};

export const ES_DISENO_INTRO = {
  heading: "¿Qué incluye un sitio web para un negocio local?",
  answer: `Un buen sitio web para un negocio local carga rápido en el celular, explica en segundos qué hace usted y dónde, y facilita llamar, escribir o agendar. Nuestros sitios incluyen diseño a la medida, SEO básico y formularios conectados a su bandeja de prospectos, desde ${money(ES_FROM_PRICE)} al mes.`,
};

export const ES_DISENO_INCLUDED: { icon: IconName; title: string; text: string }[] = [
  { icon: "target", title: "Diseño a la medida", text: "Un sitio hecho para su marca y sus clientes, no una plantilla que usan todos." },
  { icon: "phone", title: "Hecho para el celular", text: "La mayoría de las búsquedas locales se hacen desde el teléfono. Su sitio se ve y funciona bien en cualquier pantalla." },
  { icon: "search", title: "SEO desde el primer día", text: "Títulos, encabezados, estructura y datos estructurados correctos para que Google entienda su sitio." },
  { icon: "bolt", title: "Carga rápida", text: "Páginas ligeras que no hacen esperar a sus visitantes." },
  { icon: "mail", title: "Formularios que convierten", text: "Formularios bien ubicados para que la visita se convierta en prospecto." },
  { icon: "settings", title: "Conectado a su bandeja de prospectos", text: "Cada formulario llega a su bandeja. En los tres planes, los textos y correos también les dan seguimiento por usted." },
  { icon: "globe", title: "En español, inglés o ambos", text: "Llegue a todo el mercado del Valle con un sitio en el idioma de sus clientes." },
];

export const ES_DISENO_STEPS = [
  { title: "Conocemos su negocio", text: "Platicamos de sus metas, sus clientes y su competencia, y planeamos las páginas y el contenido que necesita su sitio." },
  { title: "Diseñamos y construimos", text: "Hacemos un sitio rápido y para el celular, con su marca, SEO y formularios, y lo revisamos con usted en el camino." },
  { title: "Lanzamos y cuidamos", text: "Publicamos su sitio, conectamos los formularios a su bandeja, dejamos lista la medición y seguimos aquí para cualquier cambio." },
];

export const ES_DISENO_FAQS = [
  { q: "¿Cuánto cuesta una página web para mi negocio?", a: `Si solo necesita un sitio web, cuesta ${money(ES_WEBSITE_ONLY.price)} al mes e incluye diseño, hosting y mantenimiento, más su bandeja de prospectos. Hay un cargo único de construcción de ${money(BUILD_FEE)}. El sitio también viene en los tres planes, desde The Foundation por ${money(planPrice("foundation"))} al mes, sin cargo de construcción.` },
  { q: "¿Cuánto tarda en estar listo mi sitio?", a: "La mayoría de los sitios quedan listos en 8 a 10 días. Depende del número de páginas y de qué tan rápido juntamos su contenido y sus comentarios. Le damos un calendario claro antes de empezar." },
  { q: "¿Pueden hacer mi sitio en español y en inglés?", a: "Sí. Hacemos sitios en español, en inglés o en los dos idiomas. En el Valle eso le ayuda a llegar a clientes que su competencia está ignorando." },
  { q: "¿El SEO está incluido?", a: "Sí, el SEO básico viene en cada sitio: títulos, encabezados, estructura, velocidad y datos estructurados. El SEO local continuo y su Perfil de Google vienen en los tres planes, desde The Foundation." },
  { q: "¿Tengo que firmar un contrato?", a: "No. El plan es mes a mes, sin contratos largos." },
];
