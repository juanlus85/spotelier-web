'use strict';
const config = require('./config');
const { content, pathFor, pathByKey, articlesFor } = require('./site');
const legalDocs = require('./content/legal');
const pkg = require('../package.json');

const V = pkg.version; // versión para invalidar caché de CSS/JS
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => config.siteUrl + (p === '/' ? '/' : p);
const telHref = (t) => 'tel:' + String(t).replace(/[^+\d]/g, '');
const fmtDate = (d, lang) => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const pad = (n) => String(n).padStart(2, '0');

const RING = (cls = '') => `<svg class="ring-art ${cls}" viewBox="0 0 560 560" aria-hidden="true" focusable="false"><circle class="hair" cx="280" cy="280" r="270"/><circle class="hair" cx="280" cy="280" r="220"/><circle class="ring" cx="280" cy="280" r="150"/><circle class="dot" cx="280" cy="280" r="40"/></svg>`;
const PHOTOS = {
  'hero-plaza-espana': { w: [960, 1600, 2400], ratio: '16/10', alt: { es: 'Galería de columnas de la Plaza de España de Sevilla con luz dorada', en: 'Colonnade of Plaza de España in Seville in golden light' } },
  'patio-casa-pilatos': { w: [600, 1000, 1400], ratio: '4/5', alt: { es: 'Patio de la Casa de Pilatos, Sevilla', en: 'Courtyard of Casa de Pilatos, Seville' } },
  'hotel-habitacion': { w: [600, 1000], ratio: '4/5', alt: { es: 'Habitación de hotel con luz natural', en: 'Hotel room in natural light' } },
  'apartamentos-patio': { w: [600, 1000], ratio: '4/5', alt: { es: 'Patio sevillano con fuente y plantas', en: 'Sevillian courtyard with fountain and plants' } },
  'consultoria-columnas': { w: [600, 1000], ratio: '4/5', alt: { es: 'Arcos y columnas de la Plaza de España, Sevilla', en: 'Arches and columns at Plaza de España, Seville' } },
  'informes-alcazar': { w: [600, 1000], ratio: '4/5', alt: { es: 'Patio de las Doncellas del Real Alcázar de Sevilla', en: 'Courtyard of the Royal Alcázar of Seville' } },
  'alcazar-jardin': { w: [960, 1600, 2400], ratio: '21/9', alt: { es: 'Jardines del Real Alcázar de Sevilla', en: 'Gardens of the Royal Alcázar of Seville' } },
  'habitacion-luz': { w: [960, 1600, 2400], ratio: '16/9', alt: { es: 'Luz de mañana sobre una cama de hotel', en: 'Morning light on a hotel bed' } }
};
const SERVICE_PHOTO = { hotel: 'hotel-habitacion', apartments: 'apartamentos-patio', consulting: 'consultoria-columnas', reports: 'informes-alcazar' };

function picture(name, lang, { sizes = '100vw', cls = '', eager = false, decorative = false } = {}) {
  const ph = PHOTOS[name];
  const set = (ext) => ph.w.map((w) => `/img/photos/${name}-${w}.${ext} ${w}w`).join(', ');
  const [rw, rh] = ph.ratio.split('/').map(Number);
  const w0 = ph.w[ph.w.length - 1];
  return `<picture class="${cls}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/img/photos/${name}-${ph.w[1] || ph.w[0]}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${w0}" height="${Math.round(w0 * rh / rw)}" alt="${decorative ? '' : esc(ph.alt[lang])}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}

const ARROW = '<svg class="arrow" viewBox="0 0 20 12" aria-hidden="true" focusable="false"><path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

/* ───────────── Datos estructurados ───────────── */
function addressLine() {
  const a = config.address;
  return [a.street, [a.postalCode, a.locality].filter(Boolean).join(' ')].filter(Boolean).join(', ');
}
function mapsUrl() {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`SPOTELIER ${addressLine()}, España`);
}

function orgSchema(lang) {
  const a = config.address;
  const org = {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': config.siteUrl + '/#organization',
    name: config.name,
    alternateName: config.tradeName,
    slogan: config.tagline[lang],
    description: content[lang].pages.find((p) => p.key === 'home').description,
    url: config.siteUrl + '/',
    logo: config.siteUrl + '/img/spotelier-logo-512.png',
    image: config.siteUrl + '/img/og-spotelier.png',
    email: config.email,
    address: {
      '@type': 'PostalAddress',
      ...(a.street && { streetAddress: a.street }),
      ...(a.postalCode && { postalCode: a.postalCode }),
      addressLocality: a.locality,
      addressRegion: a.region,
      addressCountry: a.country
    },
    geo: { '@type': 'GeoCoordinates', latitude: config.geo.lat, longitude: config.geo.lng },
    areaServed: config.areaServed.map((n) => ({ '@type': 'AdministrativeArea', name: n })),
    openingHours: config.openingHours,
    knowsLanguage: ['es', 'en'],
    hasMap: mapsUrl()
  };
  if (config.phone) org.telephone = config.phone.replace(/\s/g, '');
  const sameAs = [config.social.linkedin, config.social.instagram, config.googleBusinessUrl].filter(Boolean);
  if (sameAs.length) org.sameAs = sameAs;
  return org;
}

function schemas(page) {
  const lang = page.lang;
  const ui = content[lang].ui;
  const graph = [
    orgSchema(lang),
    {
      '@type': 'WebSite', '@id': config.siteUrl + '/#website', url: config.siteUrl + '/', name: config.name,
      inLanguage: ['es-ES', 'en'], publisher: { '@id': config.siteUrl + '/#organization' }
    },
    {
      '@type': 'WebPage', '@id': abs(page.path) + '#webpage', url: abs(page.path), name: page.title,
      description: page.description, inLanguage: lang === 'es' ? 'es-ES' : 'en',
      isPartOf: { '@id': config.siteUrl + '/#website' }, about: { '@id': config.siteUrl + '/#organization' }
    }
  ];
  if (page.key !== 'home') {
    const items = [{ name: ui.breadcrumbHome, path: pathFor('home', lang) }];
    if (page.article) items.push({ name: content[lang].pages.find((p) => p.key === 'resources').eyebrow, path: pathFor('resources', lang) });
    items.push({ name: page.article ? page.article.title : page.h1, path: page.path });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) }))
    });
  }
  if (page.service) {
    graph.push({
      '@type': 'Service', name: page.service.name, serviceType: page.service.type, description: page.description,
      url: abs(page.path), provider: { '@id': config.siteUrl + '/#organization' },
      areaServed: { '@type': 'City', name: 'Sevilla' }, availableLanguage: ['es', 'en']
    });
  }
  const faq = (page.blocks || []).find((b) => b.type === 'faq');
  if (faq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    });
  }
  if (page.article) {
    graph.push({
      '@type': 'Article', headline: page.article.title, description: page.description,
      datePublished: page.article.date, dateModified: page.article.date, inLanguage: lang === 'es' ? 'es-ES' : 'en',
      mainEntityOfPage: abs(page.path), image: config.siteUrl + '/img/og-spotelier.png',
      author: { '@id': config.siteUrl + '/#organization' }, publisher: { '@id': config.siteUrl + '/#organization' }
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

/* ───────────── Cabecera HTML ───────────── */
function head(page) {
  const lang = page.lang;
  const alt = pathByKey[page.key] || {};
  const hreflang = page.noindex ? '' : ['es', 'en'].filter((l) => alt[l]).map((l) =>
    `<link rel="alternate" hreflang="${l === 'es' ? 'es' : 'en'}" href="${abs(alt[l])}">`).join('\n') +
    (alt.es ? `\n<link rel="alternate" hreflang="x-default" href="${abs(alt.es)}">` : '');
  return `<!doctype html>
<html lang="${lang === 'es' ? 'es' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${abs(page.path)}">
${hreflang}
<meta property="og:type" content="${page.article ? 'article' : 'website'}">
<meta property="og:site_name" content="SPOTELIER">
<meta property="og:locale" content="${content[lang].ui.locale}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${abs(page.path)}">
<meta property="og:image" content="${config.siteUrl}/img/og-spotelier.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="ES-SE">
<meta name="geo.placename" content="Sevilla">
<meta name="geo.position" content="${config.geo.lat};${config.geo.lng}">
<meta name="ICBM" content="${config.geo.lat}, ${config.geo.lng}">
${config.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(config.googleSiteVerification)}">` : ''}
<meta name="theme-color" content="#383E42">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/Jost-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/BodoniModa-Regular.woff2" as="font" type="font/woff2" crossorigin>
${page.hero === 'home' ? `<link rel="preload" as="image" type="image/webp" imagesrcset="/img/photos/hero-plaza-espana-960.webp 960w, /img/photos/hero-plaza-espana-1600.webp 1600w, /img/photos/hero-plaza-espana-2400.webp 2400w" imagesizes="100vw">` : ''}
<link rel="stylesheet" href="/css/site.css?v=${V}">
<script src="/js/early.js?v=${V}"></script>
<script type="application/ld+json">${schemas(page)}</script>
</head>`;
}

/* ───────────── Cabecera y pie ───────────── */
function header(page) {
  const lang = page.lang, ui = content[lang].ui;
  const other = lang === 'es' ? 'en' : 'es';
  const otherPath = pathFor(page.key, other);
  const links = ui.nav.map((n) => {
    const href = pathFor(n.key, lang);
    const current = page.key === n.key || (n.key === 'resources' && page.article);
    return `<li><a href="${href}"${current ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`;
  }).join('');
  return `
<a class="skip" href="#main">${ui.skip}</a>
<header class="site-header${page.hero === 'home' ? ' header-over' : ''}">
  <div class="container header-inner">
    <a class="brand" href="${pathFor('home', lang)}" aria-label="SPOTELIER, ${lang === 'es' ? 'inicio' : 'home'}">
      <img class="logo-dark" src="/img/spotelier-wordmark.svg" alt="SPOTELIER" width="200" height="22">
      <img class="logo-light" src="/img/spotelier-wordmark-inverso.svg" alt="" width="200" height="22" aria-hidden="true">
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="nav-toggle-bars" aria-hidden="true"></span><span class="sr-only">${ui.menu}</span></button>
    <nav id="site-nav" class="site-nav" aria-label="${lang === 'es' ? 'Principal' : 'Main'}">
      <ul>${links}</ul>
      <div class="nav-actions">
        <a class="lang" href="${otherPath}" hreflang="${other}" lang="${other}" title="${esc(ui.langSwitch.title)}">${ui.langSwitch.label}</a>
        <a class="btn btn-primary btn-sm" href="${pathFor('contact', lang)}">${esc(ui.ctaNav)}</a>
      </div>
    </nav>
  </div>
</header>`;
}

function footer(page) {
  const lang = page.lang, ui = content[lang].ui;
  const svc = content[lang].services.map((s) => `<li><a href="${pathFor(s.key, lang)}">${esc(s.title)}</a></li>`).join('');
  const comp = ['about', 'resources', 'contact'].map((k) => {
    const p = content[lang].pages.find((x) => x.key === k);
    const label = k === 'contact' ? ui.ctaNav : (ui.nav.find((n) => n.key === k) || {}).label || p.eyebrow;
    return `<li><a href="${pathFor(k, lang)}">${esc(label)}</a></li>`;
  }).join('');
  const legal = ui.legalLinks.map((l) => `<a href="${pathFor(l.key, lang)}">${esc(l.label)}</a>`).join('<span aria-hidden="true">|</span>');
  const year = new Date().getFullYear();
  return `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <img src="/img/spotelier-logo-principal-inverso.svg" alt="SPOTELIER | Hospitality Management &amp; Advisory" width="240" height="44">
      <p>${esc(ui.footerText)}</p>
    </div>
    <div><h2 class="footer-title">${ui.footerServices}</h2><ul>${svc}</ul></div>
    <div><h2 class="footer-title">${ui.footerCompany}</h2><ul>${comp}</ul></div>
    <div>
      <h2 class="footer-title">${ui.footerContact}</h2>
      ${contactList(lang)}
    </div>
  </div>
  <div class="container footer-bottom">
    <p>© ${year} ${esc(config.tradeName)}. ${ui.rights}</p>
    <p class="footer-legal">${legal}</p>
  </div>
</footer>`;
}

function contactList(lang) {
  const items = [];
  items.push(`<li><a href="${mapsUrl()}" rel="noopener" target="_blank">${esc(addressLine())}<br>${lang === 'es' ? 'Sevilla, España' : 'Seville, Spain'}</a></li>`);
  if (config.phone) items.push(`<li><a href="${telHref(config.phone)}">${esc(config.phone)}</a></li>`);
  items.push(`<li><a href="mailto:${esc(config.email)}">${esc(config.email)}</a></li>`);
  if (config.whatsapp) items.push(`<li><a href="https://wa.me/${esc(config.whatsapp)}" rel="noopener" target="_blank">WhatsApp</a></li>`);
  return `<ul class="contact-list">${items.join('')}</ul>`;
}

/* ───────────── Héroes ───────────── */
function breadcrumb(page) {
  if (page.key === 'home') return '';
  const lang = page.lang, ui = content[lang].ui;
  const parts = [`<a href="${pathFor('home', lang)}">${ui.breadcrumbHome}</a>`];
  if (page.article) parts.push(`<a href="${pathFor('resources', lang)}">${esc(page.eyebrow)}</a>`);
  parts.push(`<span aria-current="page">${esc(page.article ? page.article.title : page.h1)}</span>`);
  return `<nav class="breadcrumb" aria-label="Breadcrumb">${parts.join('<span class="sep" aria-hidden="true">/</span>')}</nav>`;
}

function hero(page) {
  const lang = page.lang, ui = content[lang].ui;
  if (page.hero === 'home') {
    const foot = page.heroFoot || [];
    return `
<section class="hero-photo">
  ${picture('hero-plaza-espana', lang, { cls: 'hero-bg', eager: true })}
  <div class="hero-shade" aria-hidden="true"></div>
  <div class="container hero-photo-inner">
    <p class="eyebrow">${esc(page.eyebrow)}</p>
    <h1 class="display-hero">${esc(page.h1)}</h1>
    <span class="rule" aria-hidden="true"></span>
    <p class="lead">${esc(page.lead)}</p>
    <div class="actions">
      <a class="btn btn-gold" href="${pathFor('contact', lang)}">${esc(ui.ctaPrimary)}</a>
      <a class="btn btn-ghost" href="#servicios">${esc(ui.ctaSecondary)}</a>
    </div>
  </div>
  <div class="container hero-foot">
    <ul>${foot.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
    <p class="coords">37°23′ N | 5°59′ ${lang === 'es' ? 'O' : 'W'} | Sevilla</p>
  </div>
</section>`;
  }
  if (page.hero === 'service') {
    return `
<section class="hero hero-service">
  <div class="container hero-service-grid">
    <div>
      ${breadcrumb(page)}
      <p class="eyebrow">${esc(page.eyebrow)}</p>
      <h1 class="display-l">${esc(page.h1)}</h1>
      <span class="rule" aria-hidden="true"></span>
      <p class="lead">${esc(page.lead)}</p>
      <div class="actions">
        <a class="btn btn-primary" href="${pathFor('contact', lang)}">${esc(ui.ctaPrimary)}</a>
        ${config.phone ? `<a class="btn btn-link" href="${telHref(config.phone)}">${esc(config.phone)}</a>` : ''}
      </div>
    </div>
    <aside class="hero-aside">${SERVICE_PHOTO[page.key] ? picture(SERVICE_PHOTO[page.key], lang, { sizes: '(max-width: 1100px) 0px, 400px', eager: true }) : RING('small')}<span class="aside-ring" aria-hidden="true"></span></aside>
  </div>
</section>`;
  }
  const meta = page.article ? `<p class="article-meta">${ui.published} ${fmtDate(page.article.date, lang)} | ${page.article.minutes} ${ui.minutes}</p>` : '';
  return `
<section class="hero hero-simple">
  <div class="container narrow">
    ${breadcrumb(page)}
    <p class="eyebrow">${esc(page.eyebrow)}</p>
    <h1 class="${page.article ? 'heading-l' : 'display-l'}">${esc(page.h1)}</h1>
    ${page.lead ? `<p class="lead">${esc(page.lead)}</p>` : ''}
    ${meta}
  </div>
</section>`;
}

/* ───────────── Bloques ───────────── */
function sectionHead(eyebrow, title, extra = '') {
  return `<div class="section-head reveal">${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}<h2 class="heading">${esc(title)}</h2>${extra}</div>`;
}

const blocks = {
  services(b, page) {
    const lang = page.lang, ui = content[lang].ui;
    const cards = content[lang].services.map((s, i) => `
      <a class="service-card reveal" href="${pathFor(s.key, lang)}">
        <div class="card-media">${picture(SERVICE_PHOTO[s.key], lang, { sizes: '(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 25vw' })}</div>
        <span class="num">${pad(i + 1)}</span>
        <h3 class="title-serif">${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
        <span class="more">${esc(ui.readMore)} ${ARROW}</span>
      </a>`).join('');
    return `<section class="section" id="servicios"><div class="container">${sectionHead(b.eyebrow, b.title)}<div class="service-grid">${cards}</div></div></section>`;
  },
  types(b) {
    const items = b.items.map((t) => `<li>${esc(t)}</li>`).join('');
    return `<section class="types-band" aria-label="${esc(b.title)}"><p class="types-label container">${esc(b.title)}</p>
      <div class="marquee"><ul class="marquee-track">${items}</ul><ul class="marquee-track" aria-hidden="true">${items}</ul></div></section>`;
  },
  statement(b, page) {
    const lang = page.lang;
    return `<section class="section statement"><div class="container statement-grid">
      <div class="statement-copy reveal"><p class="eyebrow">${esc(b.eyebrow)}</p>
        <p class="statement-quote">${esc(b.quote)}</p>
        <p class="body-l">${esc(b.text)}</p>
        <a class="btn btn-link" href="${pathFor('about', lang)}">${esc(b.link)} ${ARROW}</a></div>
      <figure class="statement-media reveal">${picture('patio-casa-pilatos', lang, { sizes: '(max-width: 1100px) 100vw, 40vw' })}<figcaption>${esc(b.caption)}</figcaption></figure>
    </div></section>`;
  },
  why(b) {
    return `<section class="section section-dark"><div class="container">${sectionHead(b.eyebrow, b.title)}<div class="why-grid">${b.items.map((it, i) => `
      <div class="why-item reveal"><span class="num">${pad(i + 1)}</span><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p></div>`).join('')}</div></div></section>`;
  },
  list(b) {
    return `<section class="section"><div class="container">${sectionHead(b.eyebrow, b.title)}<div class="feature-grid">${b.items.map((it) => `
      <div class="feature reveal"><span class="spot" aria-hidden="true"></span><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p></div>`).join('')}</div></div></section>`;
  },
  models(b) {
    return `<section class="section section-alt"><div class="container">${sectionHead(b.eyebrow, b.title)}<div class="model-grid">${b.items.map((it) => `
      <div class="model"><h3 class="title-serif">${esc(it.t)}</h3><p>${esc(it.d)}</p></div>`).join('')}</div></div></section>`;
  },
  process(b, page) {
    const p = content[page.lang].shared.process;
    return `<section class="section"><div class="container">${sectionHead(p.eyebrow, p.title)}<ol class="process">${p.steps.map((s, i) => `
      <li class="reveal"><span class="num">${pad(i + 1)}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`).join('')}</ol></div></section>`;
  },
  zones(b, page) {
    const z = content[page.lang].shared.zones;
    return `<div class="photo-band">${picture('alcazar-jardin', page.lang, { cls: 'band-img' })}<p class="band-caption container">${page.lang === 'es' ? 'Real Alcázar de Sevilla' : 'Royal Alcázar of Seville'}</p></div>
    <section class="section section-alt"><div class="container zones">
      <div>${sectionHead(z.eyebrow, z.title)}<p class="body-l">${esc(z.text)}</p>
        <address class="office"><strong>SPOTELIER</strong><br>${esc(addressLine())}<br>${page.lang === 'es' ? 'Sevilla, España' : 'Seville, Spain'}</address></div>
      <ul class="chips">${z.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </div></section>`;
  },
  articles(b, page) {
    const lang = page.lang, ui = content[lang].ui;
    const list = articlesFor(lang).slice(0, 2);
    if (!list.length) return '';
    const res = content[lang].pages.find((p) => p.key === 'resources');
    return `<section class="section"><div class="container">${sectionHead(res.eyebrow, res.h1, `<a class="btn btn-link" href="${pathFor('resources', lang)}">${esc(ui.allArticles)} ${ARROW}</a>`)}
      <div class="article-grid">${list.map((a) => articleCard(a, lang)).join('')}</div></div></section>`;
  },
  articleList(b, page) {
    const lang = page.lang;
    return `<section class="section section-tight"><div class="container"><div class="article-grid">${articlesFor(lang).map((a) => articleCard(a, lang)).join('')}</div></div></section>`;
  },
  faq(b, page) {
    const ui = content[page.lang].ui;
    return `<section class="section"><div class="container faq-wrap">${sectionHead('FAQ', ui.faqTitle)}<div class="faq">${b.items.map((f) => `
      <details><summary><h3>${esc(f.q)}</h3><span class="plus" aria-hidden="true"></span></summary><p>${esc(f.a)}</p></details>`).join('')}</div></div></section>`;
  },
  cta(b, page) {
    const lang = page.lang, c = content[lang].ui.cta;
    return `<section class="cta-band">${picture('habitacion-luz', lang, { cls: 'cta-bg', decorative: true })}<div class="cta-shade" aria-hidden="true"></div><div class="container cta-inner">
      <div><p class="eyebrow">${esc(c.eyebrow)}</p><h2 class="heading">${esc(c.title)}</h2><p>${esc(c.text)}</p></div>
      <div class="cta-actions"><a class="btn btn-gold" href="${pathFor('contact', lang)}">${esc(c.button)}</a>
      ${config.phone ? `<a class="cta-phone" href="${telHref(config.phone)}">${esc(config.phone)}</a>` : ''}</div>
    </div></section>`;
  },
  prose(b) {
    return `<section class="section section-tight"><div class="container narrow prose">${b.html}</div></section>`;
  },
  legal(b, page) {
    return `<section class="section section-tight"><div class="container narrow prose legal">${legalDocs[page.lang][b.doc](config)}</div></section>`;
  },
  article(b, page) {
    const lang = page.lang, ui = content[lang].ui;
    return `<section class="section section-tight"><div class="container article-layout"><article class="prose">${page.article.html}</article>
      <aside class="article-aside"><p class="eyebrow">SPOTELIER</p><p class="title-serif">${esc(ui.cta.title)}</p>
      <a class="btn btn-primary" href="${pathFor('contact', lang)}">${esc(ui.ctaPrimary)}</a>
      ${config.phone ? `<a class="btn btn-link" href="${telHref(config.phone)}">${esc(config.phone)}</a>` : ''}</aside></div></section>`;
  },
  backhome(b, page) {
    const ui = content[page.lang].ui;
    return `<section class="section section-tight"><div class="container narrow"><a class="btn btn-primary" href="${pathFor('home', page.lang)}">${esc(ui.notFound.button)}</a></div></section>`;
  },
  contact(b, page, ctx) {
    const lang = page.lang, f = content[lang].ui.form;
    const err = ctx.error ? `<div class="form-error" role="alert">${esc(ctx.error === 'rate' ? f.errors.rate : f.errors.generic)}</div>` : '';
    const v = ctx.values || {};
    const opt = (arr, sel) => arr.map((o) => `<option${o === sel ? ' selected' : ''}>${esc(o)}</option>`).join('');
    return `<section class="section section-tight"><div class="container contact-grid">
      <form class="contact-form" method="post" action="${page.path}" novalidate>
        ${err}
        <div class="field-row">
          <label class="field"><span>${f.name} *</span><input name="name" autocomplete="name" required maxlength="120" value="${esc(v.name)}"></label>
          <label class="field"><span>${f.email} *</span><input name="email" type="email" autocomplete="email" required maxlength="160" value="${esc(v.email)}"></label>
        </div>
        <div class="field-row">
          <label class="field"><span>${f.phone}</span><input name="phone" type="tel" autocomplete="tel" maxlength="40" value="${esc(v.phone)}"></label>
          <label class="field"><span>${f.company}</span><input name="company" autocomplete="organization" maxlength="160" value="${esc(v.company)}"></label>
        </div>
        <div class="field-row">
          <label class="field"><span>${f.type}</span><select name="type">${opt(f.typeOptions, v.type)}</select></label>
          <label class="field"><span>${f.service}</span><select name="service">${opt(f.serviceOptions, v.service)}</select></label>
        </div>
        <label class="field"><span>${f.message} *</span><textarea name="message" rows="6" required maxlength="4000">${esc(v.message)}</textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <input type="hidden" name="ts" value="${Date.now()}">
        <label class="check"><input type="checkbox" name="consent" value="1" required><span>${f.consent}</span></label>
        <div class="form-foot"><button class="btn btn-primary" type="submit">${f.submit}</button><small>* ${f.required}</small></div>
      </form>
      <aside class="contact-aside">
        <h2 class="title-serif">SPOTELIER</h2>
        <p class="muted">Hospitality Management &amp; Advisory</p>
        ${contactList(lang)}
        <p class="muted small">${lang === 'es' ? 'Lunes a viernes, 9:00 a 19:00' : 'Monday to Friday, 9:00 to 19:00'}</p>
      </aside>
    </div></section>`;
  }
};

function articleCard(a, lang) {
  const ui = content[lang].ui;
  return `<a class="article-card" href="${a.path}">
    <p class="article-meta">${fmtDate(a.date, lang)} | ${a.minutes} ${ui.minutes}</p>
    <h3 class="title-serif">${esc(a.title)}</h3>
    <p>${esc(a.excerpt)}</p>
    <span class="more">${esc(ui.readArticle)} ${ARROW}</span>
  </a>`;
}

/* ───────────── Página completa ───────────── */
function renderPage(page, ctx = {}) {
  const body = (page.blocks || []).map((b) => (blocks[b.type] ? blocks[b.type](b, page, ctx) : '')).join('\n');
  return `${head(page)}
<body class="page-${esc(page.key.replace(':', '-'))}">
${header(page)}
<main id="main">
${hero(page)}
${body}
</main>
${footer(page)}
<script src="/js/site.js?v=${V}" defer></script>
</body>
</html>`;
}

function renderNotFound(lang) {
  const ui = content[lang].ui;
  const page = {
    key: 'home', lang, path: lang === 'en' ? '/en/404' : '/404', noindex: true,
    title: `${ui.notFound.title} | SPOTELIER`, description: ui.notFound.text,
    hero: 'simple', eyebrow: '404', h1: ui.notFound.title, lead: ui.notFound.text, blocks: [{ type: 'backhome' }]
  };
  return renderPage(page);
}

module.exports = { renderPage, renderNotFound, abs };
