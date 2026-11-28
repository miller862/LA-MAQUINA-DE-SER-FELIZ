// All static UI strings. Add keys here for both languages.

export const ui = {
  es: {
    'nav.inicio':         'Inicio',
    'nav.proyectos':      'Proyectos',
    'nav.blog':           'Blog',
    'nav.sobre':          'Sobre mí',
    'nav.contacto':       'Contacto',
    'nav.label':          'Navegación principal',
    'nav.menu':           'Menú',
    'nav.tema':           'Cambiar entre tema claro y oscuro',
    'nav.idioma':         'Read in English',
    'redes.label':        'Redes',
    'home.subtitle':      'Politólogo · Data Scientist',
    'home.intro':         'Un lugar para pensar con otros. Y si incomoda, mejor',
    'home.verProyectos':  'Ver proyectos',
    'home.herramientas':  'Herramientas',
    'home.analisis':      'Análisis',
    'home.todosProyectos':'Todos los proyectos',
    'home.delBlog':       'Del blog',
    'home.todoElBlog':    'Todo el blog',
    'home.noEntries':     'No hay entradas para este filtro.',
    'cta.hablemos':       'Hablemos',
    'cta.escribime':      'Escribime',
    'about.title':        'Sobre mí',
    'footer.rights':      'Todos los derechos reservados.',
    'post.minRead':       'min de lectura',
    'ficha.problema':     'Problema',
    'ficha.enfoque':      'Enfoque',
    'ficha.stack':        'Stack',
    'ficha.tecnicas':     'Técnicas',
    'ficha.resultado':    'Resultado',
    'ficha.repo':         'Ver repositorio',
    'ficha.demo':         'Ver demo',
    'ficha.detalle':      'El proyecto en detalle',
    'notfound.title':     'Página no encontrada',
    'notfound.text':      'La página que buscás no existe o cambió de lugar.',
    'notfound.back':      'Volver al inicio',
  },
  en: {
    'nav.inicio':         'Home',
    'nav.proyectos':      'Works',
    'nav.blog':           'Blog',
    'nav.sobre':          'About',
    'nav.contacto':       'Contact',
    'nav.label':          'Main navigation',
    'nav.menu':           'Menu',
    'nav.tema':           'Toggle light and dark theme',
    'nav.idioma':         'Leer en español',
    'redes.label':        'Social',
    'home.subtitle':      'Political Scientist · Data Scientist',
    'home.intro':         "A place to think with others. And if it's uncomfortable, even better.",
    'home.verProyectos':  'See works',
    'home.herramientas':  'Tools',
    'home.analisis':      'Analysis',
    'home.todosProyectos':'All works',
    'home.delBlog':       'From the blog',
    'home.todoElBlog':    'All posts',
    'home.noEntries':     'No entries for this filter.',
    'cta.hablemos':       "Let's talk",
    'cta.escribime':      'Write to me',
    'about.title':        'About me',
    'footer.rights':      'All rights reserved.',
    'post.minRead':       'min read',
    'ficha.problema':     'Problem',
    'ficha.enfoque':      'Approach',
    'ficha.stack':        'Stack',
    'ficha.tecnicas':     'Techniques',
    'ficha.resultado':    'Result',
    'ficha.repo':         'See repository',
    'ficha.demo':         'See demo',
    'ficha.detalle':      'The project in detail',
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
  'proyectos': { es: 'proyectos', en: 'works' },
  'works':     { es: 'proyectos', en: 'works' },
  'sobre-mi':  { es: 'sobre-mi',  en: 'about' },
  'about':     { es: 'sobre-mi',  en: 'about' },
  'contacto':  { es: 'contacto',  en: 'contact' },
  'contact':   { es: 'contacto',  en: 'contact' },
};

export function localizedPath(lang: Lang, path: string): string {
  const clean = path.replace(/^\/(es|en)(?=\/|$)/, '') || '/';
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
