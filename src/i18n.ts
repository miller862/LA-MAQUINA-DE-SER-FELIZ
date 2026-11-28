// All static UI strings. Add keys here for both languages.

export const ui = {
  es: {
    'nav.blog':           'Blog',
    'nav.pensamiento':    'Pensamiento',
    'nav.datos':          'Ciencia de Datos',
    'nav.sobre':          'Sobre mí',
    'home.subtitle':      'Politólogo · Data Scientist',
    'home.intro':         'Un lugar para pensar con otros. Y si incomoda, mejor',
    'home.all':           'Todo',
    'home.latest':        'Últimas entradas',
    'home.readMore':      'Leer más',
    'home.noEntries':     'No hay entradas para este filtro.',
    'vertical.pensamiento.desc': 'Política, filosofía y análisis de coyuntura.',
    'vertical.datos.desc':      'Proyectos y análisis con datos.',
    'coming.title':       'Próximamente',
    'coming.text':        'Esta sección está en construcción.',
    'about.title':        'Sobre mí',
    'footer.rights':      'Todos los derechos reservados.',
    'post.minRead':       'min de lectura',
    'notfound.title':     'Página no encontrada',
    'notfound.text':      'La página que buscás no existe o cambió de lugar.',
    'notfound.back':      'Volver al inicio',
  },
  en: {
    'nav.blog':           'Blog',
    'nav.pensamiento':    'Thinking',
    'nav.datos':          'Data Science',
    'nav.sobre':          'About',
    'home.subtitle':      'Political Scientist · Data Scientist',
    'home.intro':         "A place to think with others. And if it's uncomfortable, even better.",
    'home.all':           'All',
    'home.latest':        'Latest entries',
    'home.readMore':      'Read more',
    'home.noEntries':     'No entries for this filter.',
    'vertical.pensamiento.desc': 'Politics, philosophy and current affairs.',
    'vertical.datos.desc':      'Projects and data-driven analysis.',
    'coming.title':       'Coming Soon',
    'coming.text':        'This section is under construction.',
    'about.title':        'About me',
    'footer.rights':      'All rights reserved.',
    'post.minRead':       'min read',
    'notfound.title':     'Page not found',
    'notfound.text':      'The page you are looking for does not exist or has moved.',
    'notfound.back':      'Back to home',
  },
} as const;

export type Lang = keyof typeof ui;
export type UIKey = keyof typeof ui['es'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  if (first === 'en') return 'en';
  return 'es';
}

export function getOppositeLocale(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

const segmentMap: Record<string, Record<Lang, string>> = {
  'pensamiento':      { es: 'pensamiento',      en: 'thinking' },
  'thinking':         { es: 'pensamiento',      en: 'thinking' },
  'ciencia-de-datos': { es: 'ciencia-de-datos', en: 'data-science' },
  'data-science':     { es: 'ciencia-de-datos', en: 'data-science' },
  'sobre-mi':         { es: 'sobre-mi',         en: 'about' },
  'about':            { es: 'sobre-mi',         en: 'about' },
};

export function localizedPath(lang: Lang, path: string): string {
  const clean = path.replace(/^\/(es|en)/, '') || '/';
  const translated = clean.replace(/^\/([^/]+)/, (_, seg) => {
    const mapped = segmentMap[seg];
    return mapped ? `/${mapped[lang]}` : `/${seg}`;
  });
  if (lang === 'es') return translated || '/';
  return `/en${translated}`;
}

// ── Helpers editoriales ──────────────────────────────────────────────────────

/** "2026-06-01" → "1 de junio de 2026" / "June 1, 2026" */
export function formatDate(lang: Lang, isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate; // fallback: nunca romper
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric',
  }).format(d);
}

/** Minutos de lectura estimados a partir del cuerpo markdown (~220 palabras/min) */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body.replace(/[#>*_`\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
