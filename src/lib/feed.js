import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { isPublished } from '../content/visibility';

const meta = {
  es: { prefix: '',    blog: 'blog', works: 'proyectos', description: 'Politólogo y Data Scientist. Proyectos y blog.' },
  en: { prefix: '/en', blog: 'blog', works: 'works',     description: 'Political Scientist and Data Scientist. Projects and blog.' },
};

export async function feed(context, lang) {
  const m = meta[lang];
  const ofLang = e => e.data.lang === lang && isPublished(e);
  const posts = await getCollection('blog', ofLang);
  const works = await getCollection('proyectos', ofLang);

  const items = [
    ...posts.map(e => ({ e, section: m.blog,  description: e.data.description, categories: e.data.tags })),
    ...works.map(e => ({ e, section: m.works, description: e.data.summary,     categories: e.data.stack })),
  ].sort((a, b) => b.e.data.date.localeCompare(a.e.data.date));

  return rss({
    title: 'Manuel Miller',
    description: m.description,
    site: context.site,
    items: items.map(({ e, section, description, categories }) => ({
      title: e.data.title,
      description,
      pubDate: new Date(`${e.data.date}T00:00:00`),
      link: `${m.prefix}/${section}/${e.data.postId}/`,
      categories,
    })),
    customData: `<language>${lang}</language>`,
  });
}
