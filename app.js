'use strict';
/**
 * SPOTELIER | spotelier.es
 * Archivo de arranque para Plesk (Node.js > Application Startup File: app.js).
 */
require('./src/env');
const path = require('path');
const express = require('express');
const compression = require('compression');
const config = require('./src/config');
const { routes, pathFor, LANGS } = require('./src/site');
const { renderPage, renderNotFound } = require('./src/render');
const { sendLead } = require('./src/mail');
const { sitemap, robots } = require('./src/seo');

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

app.disable('x-powered-by');
app.set('trust proxy', true); // detrás del nginx de Plesk

/* ── Redirecciones canónicas: www → sin www, https, sin barra final ── */
app.use((req, res, next) => {
  const host = req.headers.host || '';
  const canonicalHost = new URL(config.siteUrl).host;
  if (IS_PROD && host.startsWith('www.')) {
    return res.redirect(301, config.siteUrl + req.originalUrl);
  }
  if (IS_PROD && process.env.FORCE_HTTPS === 'true' && req.protocol !== 'https' && host === canonicalHost) {
    return res.redirect(301, config.siteUrl + req.originalUrl);
  }
  if (req.path.length > 1 && req.path.endsWith('/')) {
    const q = req.originalUrl.slice(req.path.length);
    return res.redirect(301, req.path.replace(/\/+$/, '') + q);
  }
  next();
});

/* ── Cabeceras de seguridad ── */
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; form-action 'self'; frame-ancestors 'self'; base-uri 'self'; object-src 'none'");
  if (IS_PROD) res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

app.use(compression());

/* ── Archivos estáticos ── */
app.use(express.static(path.join(__dirname, 'public'), {
  index: false,
  setHeaders(res, file) {
    if (/\.(woff2|png|jpe?g|webp|avif|svg|ico)$/.test(file)) res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
    else if (/\.(css|js)$/.test(file)) res.setHeader('Cache-Control', 'public, max-age=604800');
    else res.setHeader('Cache-Control', 'public, max-age=3600');
  }
}));

app.get('/sitemap.xml', (req, res) => res.type('application/xml').set('Cache-Control', 'public, max-age=3600').send(sitemap()));
app.get('/robots.txt', (req, res) => res.type('text/plain').set('Cache-Control', 'public, max-age=3600').send(robots()));
app.get('/healthz', (req, res) => res.type('text/plain').send('ok'));

/* ── Páginas (HTML en caché de memoria) ── */
const cache = new Map();
function sendHtml(res, html, status = 200, maxAge = 600) {
  res.status(status).type('html').set('Cache-Control', `public, max-age=${maxAge}`).send(html);
}

app.get('*', (req, res, next) => {
  const page = routes.get(req.path);
  if (!page) return next();
  if (!cache.has(req.path) || !IS_PROD) cache.set(req.path, renderPage(page));
  sendHtml(res, cache.get(req.path), 200, page.key === 'contact' ? 0 : 600);
});

/* ── Formulario de contacto ── */
const hits = new Map(); // límite: 5 envíos cada 15 minutos por IP
function rateLimited(ip) {
  const now = Date.now(), win = 15 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}
const clean = (s, max) => String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

for (const lang of LANGS) {
  const formPath = pathFor('contact', lang);
  app.post(formPath, express.urlencoded({ extended: false, limit: '20kb' }), async (req, res) => {
    const b = req.body || {};
    const values = {
      name: clean(b.name, 120), email: clean(b.email, 160), phone: clean(b.phone, 40), company: clean(b.company, 160),
      type: clean(b.type, 80), service: clean(b.service, 80), message: clean(b.message, 4000)
    };
    const page = routes.get(formPath);
    const fail = (error, status = 422) => {
      res.status(status).type('html').set('Cache-Control', 'no-store').send(renderPage(page, { error, values }));
    };
    // Antispam: campo trampa relleno o envío en menos de 3 segundos → se descarta en silencio
    const elapsed = Date.now() - Number(b.ts || 0);
    if (b.website || !Number.isFinite(elapsed) || elapsed < 3000) return res.redirect(303, pathFor('thanks', lang));
    if (rateLimited(req.ip)) return fail('rate', 429);
    if (!values.name || !EMAIL.test(values.email) || values.message.length < 5 || b.consent !== '1') return fail('invalid');
    try {
      await sendLead({ ...values, lang, page: formPath, ip: req.ip, date: new Date().toISOString(), consent: true });
    } catch (e) {
      console.error('[mail] Error al enviar:', e.message); // la solicitud ya está guardada en data/leads.jsonl
    }
    res.redirect(303, pathFor('thanks', lang));
  });
}

/* ── 404 ── */
app.use((req, res) => {
  const lang = req.path.startsWith('/en') ? 'en' : 'es';
  res.status(404).type('html').set('Cache-Control', 'no-store').send(renderNotFound(lang));
});

/* ── Errores ── */
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error(err);
  res.status(500).type('text').send('Error interno. Inténtelo de nuevo más tarde.');
});

app.listen(PORT, () => console.log(`SPOTELIER web en el puerto ${PORT} (${IS_PROD ? 'producción' : 'desarrollo'})`));
