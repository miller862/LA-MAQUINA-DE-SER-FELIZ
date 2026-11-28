// Tags: lista canónica, alias por idioma y etiqueta visible. Los colores viven en src/styles/tokens.css.

const tagLabels: Record<string, { es: string; en: string }> = {
  politica:          { es: 'política',          en: 'politics' },
  filosofia:         { es: 'filosofía',         en: 'philosophy' },
  economia:          { es: 'economía',          en: 'economics' },
  'opinion-publica': { es: 'opinión pública',   en: 'public opinion' },
  'relaciones internacionales': { es: 'relaciones internacionales', en: 'international relations' },
  nlp:               { es: 'NLP',               en: 'NLP' },
  llm:               { es: 'LLM',               en: 'LLM' },
  python:            { es: 'Python',            en: 'Python' },
  ml:                { es: 'ML',                en: 'ML' },
  ia:                { es: 'IA',                en: 'AI' },
  estadistica:       { es: 'estadística',       en: 'statistics' },
  opinion:           { es: 'opinión',           en: 'opinion' },
};

// Variantes en cualquier idioma → clave canónica
const tagAliases: Record<string, string> = {
  'politics':                'politica',
  'philosophy':              'filosofia',
  'economy':                 'economia',
  'economics':               'economia',
  'international relations': 'relaciones internacionales',
  'public opinion':          'opinion-publica',
  'machine learning':        'ml',
  'artificial intelligence': 'ia',
  'ai':                      'ia',
  'statistics':              'estadistica',
};

function slugify(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}

export function tagKey(tag: string): string {
  const s = slugify(tag);
  if (tagAliases[s]) return tagAliases[s];
  const hyphen = s.replace(/\s+/g, '-');
  return tagLabels[hyphen] ? hyphen : s;
}

export function tagLabel(tag: string, lang: 'es' | 'en'): string {
  return tagLabels[tagKey(tag)]?.[lang] ?? tag;
}
