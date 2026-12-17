import type { IconName } from "@/components/Icon";
import type { Source } from "@/lib/texasMedspa";
import { ES_PATHS } from "@/lib/es";

// Bilingual med spa marketing, added 2026-12-07 (90-day plan week 10, Spanish phase 2):
// /bilingual-med-spa-marketing (English) and /es/marketing-para-med-spas (Spanish), an hreflang pair.
//
// Rules for anyone editing these:
// - Census numbers: ACS 2020-2024 5-year, table C16001 (population 5 and older), read 2026-12-07. Re-check before changing.
// - Med spa website numbers: our 2026-12-07 re-check of the 686-homepage sample from The Texas Med Spa Website Report
//   2026. 676 loaded. A site counts only if a Spanish page on the practice's own domain loads with Spanish text, or the
//   homepage itself is in Spanish. Aggregates only: never name a practice.
// - Google guidance is quoted from Search Central "Managing multi-regional and multilingual sites", read 2026-12-07.
// - Prices are never typed here. The page renders them from PLANS / WEBSITE_ONLY in lib/site.ts (plans since 2026-12-17).
// - No health or results claims, no promised rankings, no em dashes.

export const BILINGUAL_PATHS = { en: "/bilingual-med-spa-marketing", es: ES_PATHS.medspa } as const;

/** Re-check of the report sample, 2026-12-07. */
export const SPANISH_CHECK = {
  loaded: 676,
  withSpanishPage: 15,
  valleyLoaded: 123,
  valleyWithSpanishPage: 7,
  translateButtonOnly: 17,
};

const REPORT_URL = "https://rgvperformancemarketing.com/research/texas-med-spa-website-report-2026";

export type BilingualCopy = {
  lang: "en" | "es";
  path: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  crumbs: { name: string; path: string }[];
  eyebrow: string;
  h1: string;
  heroSub: string;
  bookLabel: string;
  switchLabel: string;
  answerPill: string;
  answerHeading: string;
  answer: string;
  answerBody: string[];
  stats: { value: string; label: string }[];
  statsNote: string;
  findingsPill: string;
  findingsHeading: string;
  findings: string[];
  tablePill: string;
  tableHeading: string;
  tableIntro: string;
  tableCols: [string, string, string];
  tableRows: { label: string; button: string; pages: string }[];
  playPill: string;
  playHeading: string;
  playbook: { icon: IconName; title: string; text: string }[];
  homePill: string;
  homeHeading: string;
  homeText: string;
  homeLinks: { label: string; href: string }[];
  pricingPill: string;
  pricingHeading: string;
  plansLabel: string;
  plansText: string;
  perMonth: string;
  planListHeading: string;
  adSpendLabel: string;
  websiteOnlyLabel: string;
  buildFeeLine: (fee: string) => string;
  pricingNote: string;
  pricingLinkLabel: string;
  pricingHref: string;
  faqPill: string;
  faqHeading: string;
  faqs: (prices: { foundation: string; waitlist: string; department: string; site: string }) => { q: string; a: string }[];
  relatedHeading: string;
  related: { label: string; href: string }[];
  sourcesHeading: string;
  sources: Source[];
  sourcesNote: string;
  ctaHeading: string;
  ctaText: string;
};

export const BILINGUAL_EN: BilingualCopy = {
  lang: "en",
  path: BILINGUAL_PATHS.en,
  metaTitle: "Bilingual Med Spa Marketing",
  metaDescription:
    "Spanish treatment pages, Google posts, ads and follow-up texts for med spas. Only 15 of 676 Texas med spa sites we checked had a Spanish page.",
  keywords: [
    "bilingual med spa marketing",
    "spanish marketing for med spas",
    "med spa marketing in spanish",
    "hispanic marketing med spa",
    "spanish website for med spa",
    "bilingual aesthetic practice marketing",
  ],
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Medspa Marketing", path: "/medspa-marketing" },
    { name: "Bilingual Med Spa Marketing", path: BILINGUAL_PATHS.en },
  ],
  eyebrow: "Med Spas · English & Spanish",
  h1: "Bilingual Med Spa Marketing for Spanish-Speaking Clients",
  heroSub:
    "Spanish treatment pages, Google posts, ads and follow-up texts for med spas whose clients book in Spanish. From a team based in Harlingen, in the Rio Grande Valley, at prices you can read before we talk.",
  bookLabel: "Book a 15-Minute Call",
  switchLabel: "Ver en español",
  answerPill: "The Short Answer",
  answerHeading: "What Is Bilingual Med Spa Marketing?",
  answer:
    "Bilingual med spa marketing means a client can find you, read about a treatment and book in Spanish, not only in English. In practice that means Spanish treatment pages with their own web addresses, Google Business posts and ads in Spanish, and follow-up texts that answer in the language the client used.",
  answerBody: [
    "About 43 million people in the U.S. speak Spanish at home, and in Texas it's 28% of everyone 5 and older. Yet when we re-checked the med spa homepages from The Texas Med Spa Website Report 2026 in December, only 15 of the 676 that loaded had a Spanish page. A med spa that builds real Spanish pages is doing something few of its competitors have done.",
  ],
  stats: [
    { value: "42.9M", label: "people in the U.S. speak Spanish at home (age 5 and older)" },
    { value: "28.1%", label: "of Texans 5 and older speak Spanish at home" },
    { value: "78.9%", label: "speak Spanish at home in the McAllen metro, and 71.3% in Brownsville-Harlingen" },
    { value: "2.2%", label: "of 676 Texas med spa homepages we checked have a Spanish page" },
  ],
  statsNote:
    "Census figures: American Community Survey 2020 to 2024, table C16001. Med spa figures: our December 7, 2026 re-check of The Texas Med Spa Website Report 2026 sample. Sources are listed at the bottom of this page.",
  findingsPill: "What We Found",
  findingsHeading: "How Many Texas Med Spa Websites Have a Spanish Page?",
  findings: [
    `On December 7, 2026 we re-checked the 686 med spa and aesthetic practice homepages from The Texas Med Spa Website Report 2026 for one thing: can a client read about your treatments in Spanish? ${SPANISH_CHECK.loaded} homepages loaded. ${SPANISH_CHECK.withSpanishPage} of them, about 2%, link to a Spanish page on the practice's own site or are written in Spanish.`,
    `In the Rio Grande Valley, where 71% to 79% of residents speak Spanish at home, it was ${SPANISH_CHECK.valleyWithSpanishPage} of ${SPANISH_CHECK.valleyLoaded} homepages, about 6%. Another ${SPANISH_CHECK.translateButtonOnly} sites across the sample offer only a translate button. It swaps the words in the visitor's browser, and we found no Spanish page behind it for Google to show.`,
    "The sample came from our own lists, so read it as a snapshot of the market, not a count of every practice. A practice can also have Spanish-speaking staff without a Spanish website. We counted what a client can see on the site.",
  ],
  tablePill: "Translate Button or Spanish Pages",
  tableHeading: "A Translate Button vs. Real Spanish Pages",
  tableIntro:
    "Google's guidance for multilingual sites recommends a separate web address for each language version of a page, and says Google decides a page's language from the text a visitor can see. A translate button that works in the browser gives Google neither.",
  tableCols: ["", "Translate button", "Spanish pages"],
  tableRows: [
    { label: "Its own web address Google can list", button: "No. The words change in the browser.", pages: "Yes. Each Spanish page has its own URL." },
    { label: "Google can tell the page is in Spanish", button: "No. Google reads the English page.", pages: "Yes. The visible text is Spanish." },
    { label: "Linked to the English version (hreflang)", button: "No", pages: "Yes, in both directions" },
    { label: "Treatment names and provider credentials checked", button: "No. Machine translation.", pages: "Yes. Written and reviewed before it goes live." },
    { label: "Google posts, ads and follow-up texts in Spanish", button: "Not covered", pages: "Part of the plan" },
  ],
  playPill: "What We Build",
  playHeading: "What We Build in Spanish",
  playbook: [
    { icon: "globe", title: "Spanish treatment pages", text: "Your key treatments on their own Spanish pages, linked to the English versions, with an Español link in the menu. Visitors choose the language. We never redirect them." },
    { icon: "map-pin", title: "Google Business Profile in Spanish", text: "Posts and offers written in Spanish, so a client who searches in Spanish can see you speak their language." },
    { icon: "megaphone", title: "Spanish ads on Google and Meta", text: "Ads written in Spanish for Spanish-speaking audiences, sent to the matching Spanish page. Google and Meta bill the ad spend to you directly." },
    { icon: "chat", title: "Follow-up in the client's language", text: "Missed-call text back, reminders and follow-up texts that go out in Spanish for clients who write in Spanish." },
    { icon: "shield", title: "The same rules in both languages", text: "Whatever your state requires in your ads applies in Spanish too. We translate provider credentials and supervision details, not just the headline." },
    { icon: "users", title: "Your words, in Spanish", text: "We ask your team which treatment names clients use in Spanish and write the pages around them, so they sound like your practice." },
  ],
  homePill: "Based in the Valley",
  homeHeading: "From Harlingen, Where Spanish Is Everyday Business",
  homeText:
    "We're based in Harlingen, Texas, in a metro where 71% of residents 5 and older speak Spanish at home. We work with med spas and aesthetic practices nationwide, over text, email and video calls. Valley practices can start with our McAllen and Brownsville pages.",
  homeLinks: [
    { label: "Med spa marketing in McAllen", href: "/med-spa-marketing-mcallen-tx" },
    { label: "Med spa marketing in Brownsville", href: "/med-spa-marketing-brownsville-tx" },
    { label: "Everything we do for med spas", href: "/medspa-marketing" },
  ],
  pricingPill: "Pricing",
  pricingHeading: "Published, Month-to-Month Prices",
  plansLabel: "Plans start at",
  plansText: "Three plans, each with one job. Your website, Google page, ads and follow-up can be in English, Spanish or both.",
  perMonth: "/mo",
  planListHeading: "Pick the job you want done",
  adSpendLabel: "+ ad spend",
  websiteOnlyLabel: "Just need a website?",
  buildFeeLine: (fee) => `Website only adds a one-time ${fee} build fee. The three plans have no setup fees.`,
  pricingNote: "Every plan is month-to-month, with no contracts. Google and Meta bill ad spend to you directly. Already a client? Nothing changes.",
  pricingLinkLabel: "See all prices",
  pricingHref: "/pricing",
  faqPill: "FAQ",
  faqHeading: "Bilingual Med Spa Marketing Questions",
  faqs: ({ foundation, waitlist, department, site }) => [
    {
      q: "What is bilingual med spa marketing?",
      a: "It means a client can find you, read about a treatment and book in Spanish as well as English. That covers Spanish treatment pages with their own web addresses, Google Business posts and ads in Spanish, and follow-up texts in the language the client used.",
    },
    {
      q: "Is a translate button enough for a med spa website?",
      a: "Usually not for search. Google recommends a separate web address for each language version of a page and decides a page's language from the visible text. A button that translates in the visitor's browser gives Google neither, and machine translation can get treatment names and provider credentials wrong.",
    },
    {
      q: "How many med spas have a Spanish website?",
      a: `In our December 2026 re-check of ${SPANISH_CHECK.loaded} Texas med spa homepages, ${SPANISH_CHECK.withSpanishPage} (about 2%) had a Spanish page on their own site. In the Rio Grande Valley it was ${SPANISH_CHECK.valleyWithSpanishPage} of ${SPANISH_CHECK.valleyLoaded}. The sample came from our own lists, so treat it as a snapshot, not a count of every practice.`,
    },
    {
      q: "Can you write my med spa ads in Spanish?",
      a: `Yes. The Waitlist (${waitlist}/mo) and The Marketing Department (${department}/mo) include ads we make and run, and we can write them in Spanish and send them to the matching Spanish page. Google and Meta bill the ad spend to you directly.`,
    },
    {
      q: "Do you only work with Texas med spas?",
      a: "No. We're based in Harlingen, Texas, and work with med spas and aesthetic practices nationwide. Spanish-speaking clients aren't only in Texas: about 43 million people across the U.S. speak Spanish at home.",
    },
    {
      q: "What does it cost?",
      a: `We have three plans: The Foundation is ${foundation}/mo, The Waitlist is ${waitlist}/mo plus ad spend, and The Marketing Department is ${department}/mo plus ad spend. Each one can be in English, Spanish or both. Just need a website? It's ${site}/mo. Every plan is month-to-month.`,
    },
  ],
  relatedHeading: "Related",
  related: [
    { label: "Marketing para med spas (en español)", href: BILINGUAL_PATHS.es },
    { label: "The Texas Med Spa Website Report 2026", href: "/research/texas-med-spa-website-report-2026" },
    { label: "Med spa SEO", href: "/med-spa-seo" },
    { label: "Med spa advertising", href: "/med-spa-advertising" },
    { label: "Pricing", href: "/pricing" },
  ],
  sourcesHeading: "Sources",
  sources: [
    { label: "U.S. Census Bureau, American Community Survey 2020-2024 5-year, table C16001 (language spoken at home, age 5 and older)", url: "https://data.census.gov/table/ACSDT5Y2024.C16001" },
    { label: "Google Search Central, Managing multi-regional and multilingual sites", url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" },
    { label: "RGV Performance Marketing, The Texas Med Spa Website Report 2026 (sample re-checked December 7, 2026)", url: REPORT_URL },
  ],
  sourcesNote: "Read December 7, 2026. Med spa figures are aggregates; no practice is named.",
  ctaHeading: "Be Found in Spanish Too",
  ctaText: "Fifteen minutes with Kelsey. Tell us which treatments your clients ask about in Spanish, and we'll tell you which pages we'd build first.",
};

export const BILINGUAL_ES: BilingualCopy = {
  lang: "es",
  path: BILINGUAL_PATHS.es,
  metaTitle: "Marketing para Med Spas | RGV Performance Marketing",
  metaDescription:
    "Marketing para med spas en español: páginas de tratamientos, Perfil de Google, anuncios y seguimiento por texto. Solo 15 de 676 sitios en Texas lo tienen.",
  keywords: [
    "marketing para med spas",
    "agencia de marketing para med spas",
    "marketing para clínicas de estética",
    "publicidad para med spa",
    "marketing para med spa en español",
  ],
  crumbs: [
    { name: "Inicio", path: "/" },
    { name: "Español", path: ES_PATHS.hub },
    { name: "Marketing para med spas", path: BILINGUAL_PATHS.es },
  ],
  eyebrow: "Med spas · En español",
  h1: "Marketing para Med Spas, en Español y en Inglés",
  heroSub:
    "Páginas de tratamientos, publicaciones en Google, anuncios y mensajes de seguimiento en español, para med spas cuyos clientes reservan en español. Un equipo con sede en Harlingen, en el Valle del Río Grande, con precios publicados.",
  bookLabel: "Agendar llamada gratis",
  switchLabel: "View in English",
  answerPill: "La Respuesta Corta",
  answerHeading: "¿Qué es el marketing bilingüe para med spas?",
  answer:
    "Es que un cliente pueda encontrarlo, leer sobre un tratamiento y reservar en español, no solo en inglés. En la práctica son páginas de tratamientos en español con su propia dirección web, publicaciones de Google y anuncios en español, y mensajes de seguimiento que responden en el idioma que usó el cliente.",
  answerBody: [
    "En Estados Unidos, unos 43 millones de personas hablan español en casa, y en Texas son el 28% de los mayores de 5 años. Aun así, cuando revisamos de nuevo en diciembre los sitios de med spas de The Texas Med Spa Website Report 2026, solo 15 de los 676 que cargaron tenían una página en español. Un med spa con buenas páginas en español hace algo que pocos de sus competidores han hecho.",
  ],
  stats: [
    { value: "42.9M", label: "personas en EE. UU. hablan español en casa (5 años o más)" },
    { value: "28.1%", label: "de los texanos de 5 años o más hablan español en casa" },
    { value: "78.9%", label: "hablan español en casa en el área de McAllen, y 71.3% en Brownsville-Harlingen" },
    { value: "2.2%", label: "de 676 sitios de med spas en Texas que revisamos tienen una página en español" },
  ],
  statsNote:
    "Datos del Censo: American Community Survey 2020 a 2024, tabla C16001. Datos de med spas: nuestra revisión del 7 de diciembre de 2026 de la muestra de The Texas Med Spa Website Report 2026. Las fuentes están al final de esta página.",
  findingsPill: "Lo Que Encontramos",
  findingsHeading: "¿Cuántos sitios de med spas en Texas tienen una página en español?",
  findings: [
    `El 7 de diciembre de 2026 revisamos otra vez los 686 sitios de med spas y clínicas de estética de The Texas Med Spa Website Report 2026 con una sola pregunta: ¿puede un cliente leer sobre sus tratamientos en español? Cargaron ${SPANISH_CHECK.loaded} páginas de inicio. Solo ${SPANISH_CHECK.withSpanishPage}, cerca del 2%, tienen una página en español en el propio sitio de la clínica o están escritas en español.`,
    `En el Valle del Río Grande, donde entre el 71% y el 79% de los residentes hablan español en casa, fueron ${SPANISH_CHECK.valleyWithSpanishPage} de ${SPANISH_CHECK.valleyLoaded}, cerca del 6%. Otros ${SPANISH_CHECK.translateButtonOnly} sitios de la muestra solo tienen un botón de traducción. Ese botón cambia las palabras en el navegador del visitante, y no encontramos detrás una página en español que Google pueda mostrar.`,
    "La muestra salió de nuestras propias listas, así que es una foto del mercado, no un conteo de todas las clínicas. Una clínica puede tener personal que habla español sin tener un sitio en español. Contamos lo que un cliente puede ver en el sitio.",
  ],
  tablePill: "Botón o Páginas en Español",
  tableHeading: "Botón de Traducción vs. Páginas Reales en Español",
  tableIntro:
    "La guía de Google para sitios en varios idiomas recomienda una dirección web distinta para cada versión de idioma de una página, y dice que Google decide el idioma de una página por el texto que el visitante puede ver. Un botón que traduce en el navegador no le da a Google ninguna de las dos cosas.",
  tableCols: ["", "Botón de traducción", "Páginas en español"],
  tableRows: [
    { label: "Una dirección web propia que Google puede mostrar", button: "No. Las palabras cambian en el navegador.", pages: "Sí. Cada página en español tiene su propia URL." },
    { label: "Google sabe que la página está en español", button: "No. Google lee la página en inglés.", pages: "Sí. El texto visible está en español." },
    { label: "Enlazada a la versión en inglés (hreflang)", button: "No", pages: "Sí, en las dos direcciones" },
    { label: "Nombres de tratamientos y credenciales revisados", button: "No. Traducción automática.", pages: "Sí. Se escriben y revisan antes de publicar." },
    { label: "Publicaciones de Google, anuncios y mensajes en español", button: "No incluidos", pages: "Parte del plan" },
  ],
  playPill: "Lo Que Hacemos",
  playHeading: "Lo Que Hacemos en Español",
  playbook: [
    { icon: "globe", title: "Páginas de tratamientos en español", text: "Sus tratamientos principales en sus propias páginas en español, enlazadas a las versiones en inglés, con un enlace a English en el menú. El visitante elige el idioma. Nunca lo redirigimos." },
    { icon: "map-pin", title: "Perfil de Google en español", text: "Publicaciones y ofertas escritas en español, para que el cliente que busca en español vea que usted habla su idioma." },
    { icon: "megaphone", title: "Anuncios en español en Google y Meta", text: "Anuncios escritos en español para públicos que hablan español, que llevan a la página en español que les corresponde. Google y Meta le cobran la inversión directamente." },
    { icon: "chat", title: "Seguimiento en el idioma del cliente", text: "Mensaje de texto cuando pierde una llamada, recordatorios y seguimiento en español para los clientes que le escriben en español." },
    { icon: "shield", title: "Las mismas reglas en los dos idiomas", text: "Lo que su estado exige en sus anuncios también aplica en español. Traducimos las credenciales y la supervisión del proveedor, no solo el título." },
    { icon: "users", title: "Sus palabras, en español", text: "Le preguntamos a su equipo cómo llaman sus clientes a cada tratamiento en español y escribimos las páginas con esas palabras, para que suenen como su clínica." },
  ],
  homePill: "Desde el Valle",
  homeHeading: "Desde Harlingen, Donde el Español Es Parte del Día a Día",
  homeText:
    "Tenemos sede en Harlingen, Texas, en un área donde el 71% de los residentes de 5 años o más hablan español en casa. Trabajamos con med spas y clínicas de estética en todo Estados Unidos, por texto, correo y videollamada. Si su clínica está en el Valle, vea nuestras páginas para McAllen y Brownsville (en inglés).",
  homeLinks: [
    { label: "Med spas en McAllen (en inglés)", href: "/med-spa-marketing-mcallen-tx" },
    { label: "Med spas en Brownsville (en inglés)", href: "/med-spa-marketing-brownsville-tx" },
    { label: "Todos nuestros servicios en español", href: ES_PATHS.hub },
  ],
  pricingPill: "Precios",
  pricingHeading: "Precios Publicados, Mes a Mes",
  plansLabel: "Planes desde",
  plansText: "Tres planes, y cada uno hace un solo trabajo. Su sitio, su página de Google, sus anuncios y el seguimiento pueden ser en inglés, español o ambos.",
  perMonth: " al mes",
  planListHeading: "Elija el trabajo que quiere que hagamos",
  adSpendLabel: "+ inversión en anuncios",
  websiteOnlyLabel: "¿Solo necesita un sitio web?",
  buildFeeLine: (fee) => `Solo sitio web lleva un cargo único de construcción de ${fee}. Los tres planes no tienen cargos de instalación.`,
  pricingNote: "Todos los planes son mes a mes, sin contratos. Google y Meta le cobran la inversión en anuncios directamente. ¿Ya es cliente? No cambia nada.",
  pricingLinkLabel: "Ver todos los precios",
  pricingHref: ES_PATHS.precios,
  faqPill: "Preguntas",
  faqHeading: "Preguntas Frecuentes",
  faqs: ({ foundation, waitlist, department, site }) => [
    {
      q: "¿Qué es el marketing bilingüe para med spas?",
      a: "Es que un cliente pueda encontrarlo, leer sobre un tratamiento y reservar en español, además de en inglés. Incluye páginas de tratamientos en español con su propia dirección web, publicaciones de Google y anuncios en español, y mensajes de seguimiento en el idioma que usó el cliente.",
    },
    {
      q: "¿Basta con un botón de traducción en el sitio de mi med spa?",
      a: "Para Google, normalmente no. Google recomienda una dirección web distinta para cada versión de idioma y decide el idioma de una página por el texto visible. Un botón que traduce en el navegador no le da ninguna de las dos cosas, y la traducción automática puede equivocarse con los nombres de los tratamientos y las credenciales del proveedor.",
    },
    {
      q: "¿Cuántos med spas tienen un sitio en español?",
      a: `En nuestra revisión de diciembre de 2026 de ${SPANISH_CHECK.loaded} sitios de med spas en Texas, ${SPANISH_CHECK.withSpanishPage} (cerca del 2%) tenían una página en español en su propio sitio. En el Valle del Río Grande fueron ${SPANISH_CHECK.valleyWithSpanishPage} de ${SPANISH_CHECK.valleyLoaded}. La muestra salió de nuestras propias listas, así que es una foto del mercado, no un conteo de todas las clínicas.`,
    },
    {
      q: "¿Pueden hacer los anuncios de mi med spa en español?",
      a: `Sí. The Waitlist (${waitlist} al mes) y The Marketing Department (${department} al mes) incluyen anuncios que hacemos y manejamos nosotros. Podemos escribirlos en español y llevarlos a la página en español que les corresponde. Google y Meta le cobran la inversión directamente.`,
    },
    {
      q: "¿Trabajan solo con med spas de Texas?",
      a: "No. Tenemos sede en Harlingen, Texas, y trabajamos con med spas y clínicas de estética en todo Estados Unidos. Los clientes que hablan español no están solo en Texas: unos 43 millones de personas en el país hablan español en casa.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: `Tenemos tres planes: The Foundation cuesta ${foundation} al mes, The Waitlist ${waitlist} al mes más inversión en anuncios, y The Marketing Department ${department} al mes más inversión en anuncios. Cada uno puede ser en inglés, español o ambos. ¿Solo necesita un sitio web? Cuesta ${site} al mes. Todo es mes a mes.`,
    },
  ],
  relatedHeading: "Páginas relacionadas",
  related: [
    { label: "Bilingual med spa marketing (in English)", href: BILINGUAL_PATHS.en },
    { label: "Diseño de páginas web", href: ES_PATHS.diseno },
    { label: "Precios", href: ES_PATHS.precios },
    { label: "The Texas Med Spa Website Report 2026 (en inglés)", href: "/research/texas-med-spa-website-report-2026" },
  ],
  sourcesHeading: "Fuentes",
  sources: [
    { label: "Oficina del Censo de EE. UU., American Community Survey 2020-2024 de 5 años, tabla C16001 (idioma que se habla en casa, 5 años o más)", url: "https://data.census.gov/table/ACSDT5Y2024.C16001" },
    { label: "Google Search Central, Administrar sitios multirregionales y multilingües", url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=es" },
    { label: "RGV Performance Marketing, The Texas Med Spa Website Report 2026 (muestra revisada el 7 de diciembre de 2026)", url: REPORT_URL },
  ],
  sourcesNote: "Consultadas el 7 de diciembre de 2026. Los datos de med spas son totales; no se nombra a ninguna clínica.",
  ctaHeading: "Que lo Encuentren en Español",
  ctaText: "Agende una llamada de estrategia gratis. Revisamos su sitio y su Perfil de Google y le decimos qué páginas en español haríamos primero.",
};
