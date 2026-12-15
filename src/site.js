'use strict';
/* Registro de páginas y rutas, en los dos idiomas. */
const content = { es: require('./content/es'), en: require('./content/en') };
const articles = require('./content/articles');

const LANGS = ['es', 'en'];
const resourcesBase = { es: '/recursos', en: '/en/resources' };

// key -> { es: path, en: path }
const pathByKey = {};
// path -> page descriptor
const routes = new Map();

for (const lang of LANGS) {
  for (const page of content[lang].pages) {
    pathByKey[page.key] = pathByKey[page.key] || {};
    pathByKey[page.key][lang] = page.path;
    routes.set(page.path, { ...page, lang });
  }
}

for (const a of articles) {
  const key = 'article:' + a.key;
  pathByKey[key] = {};
  for (const lang of LANGS) {
    const t = a[lang];
    if (!t) continue;
    const path = `${resourcesBase[lang]}/${t.slug}`;
    pathByKey[key][lang] = path;
    routes.set(path, {
      key, lang, path, article: { ...t, date: a.date },
      title: `${t.title} | SPOTELIER`,
      description: t.description,
      hero: 'article',
      eyebrow: lang === 'es' ? 'Recursos' : 'Resources',
      h1: t.title,
      lead: t.excerpt,
      blocks: [{ type: 'article' }, { type: 'cta' }]
    });
  }
}

function pathFor(key, lang) {
  const p = pathByKey[key];
  if (!p) return lang === 'en' ? '/en' : '/';
  return p[lang] || p.es;
}

function articlesFor(lang) {
  return articles
    .filter((a) => a[lang])
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((a) => ({ ...a[lang], date: a.date, path: pathFor('article:' + a.key, lang) }));
}

module.exports = { content, routes, pathFor, pathByKey, articlesFor, LANGS };
