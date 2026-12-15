'use strict';
const config = require('./config');
const { routes, pathByKey } = require('./site');

const BUILD_DATE = new Date().toISOString().slice(0, 10);
const priority = (p) => (p.key === 'home' ? '1.0' : p.service ? '0.9' : p.article ? '0.6' : ['about', 'contact', 'resources'].includes(p.key) ? '0.7' : '0.3');

function sitemap() {
  const urls = [];
  for (const page of routes.values()) {
    if (page.noindex) continue;
    const alt = pathByKey[page.key] || {};
    const links = Object.entries(alt).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${config.siteUrl}${p === '/' ? '/' : p}"/>`);
    if (alt.es) links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${config.siteUrl}${alt.es === '/' ? '/' : alt.es}"/>`);
    urls.push(`  <url>
    <loc>${config.siteUrl}${page.path === '/' ? '/' : page.path}</loc>
    <lastmod>${page.article ? page.article.date : BUILD_DATE}</lastmod>
    <priority>${priority(page)}</priority>
${links.join('\n')}
  </url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;
}

function robots() {
  return `User-agent: *
Allow: /
Disallow: /contacto/gracias
Disallow: /en/contact/thank-you

Sitemap: ${config.siteUrl}/sitemap.xml
`;
}

module.exports = { sitemap, robots };
