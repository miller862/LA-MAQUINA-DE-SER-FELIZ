import { getCollection } from 'astro:content';
import { isPublished } from '../content/visibility';
import { localizedPath, getOppositeLocale, type Lang } from '../i18n';

// Si la entrada no tiene traducción publicada, el toggle de idioma lleva al índice de la sección.
export async function otraVersion(coleccion: 'blog' | 'proyectos', postId: string, lang: Lang, seccion: string) {
  const otro = getOppositeLocale(lang);
  const pares = await getCollection(coleccion, e => e.data.lang === otro && e.data.postId === postId && isPublished(e));
  const existe = pares.length > 0;
  return { existe, href: localizedPath(otro, existe ? `${seccion}${postId}/` : seccion) };
}
