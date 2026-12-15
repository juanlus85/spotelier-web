'use strict';
/**
 * Datos de la empresa. Cambia aquí teléfono, correo, dirección y redes,
 * o defínelos como variables de entorno en Plesk (tienen prioridad).
 * Lo que quede vacío simplemente no se muestra ni se publica en los datos estructurados.
 */
const env = process.env;

module.exports = {
  siteUrl: (env.SITE_URL || 'https://spotelier.es').replace(/\/$/, ''),
  name: 'SPOTELIER',
  tradeName: 'Spotelier',
  legalName: env.LEGAL_NAME || 'Ana Pérez Peramo', // Titular del sitio (persona física o razón social)
  taxId: env.TAX_ID || '77807125-B',           // NIF/CIF para el aviso legal
  registry: env.REGISTRY_INFO || '',           // Solo si es sociedad: datos del Registro Mercantil
  tagline: {
    es: 'El lugar exacto. La gestión precisa.',
    en: 'The right place. The right hands.'
  },
  descriptor: 'Hospitality Management & Advisory',
  phone: env.CONTACT_PHONE || '+34 655 432 612',
  whatsapp: env.CONTACT_WHATSAPP || '34655432612', // Solo dígitos con prefijo; vacío para ocultar
  email: env.CONTACT_EMAIL || 'info@spotelier.es',
  address: {
    street: env.ADDRESS_STREET || 'Calle Adriano, 6',
    postalCode: env.ADDRESS_POSTAL_CODE || '41001',
    locality: 'Sevilla',
    region: 'Andalucía',
    country: 'ES'
  },
  // Coordenadas aproximadas de Calle Adriano 6 (El Arenal). Compruébalas en Google Maps.
  geo: {
    lat: Number(env.GEO_LAT || 37.3870),
    lng: Number(env.GEO_LNG || -5.9979)
  },
  openingHours: env.OPENING_HOURS || 'Mo-Fr 09:00-19:00',
  social: {
    linkedin: env.SOCIAL_LINKEDIN || '',
    instagram: env.SOCIAL_INSTAGRAM || ''
  },
  googleBusinessUrl: env.GOOGLE_BUSINESS_URL || '', // Enlace a la ficha de Google Business Profile
  // Verificación de Google Search Console (solo el código del meta tag)
  googleSiteVerification: env.GOOGLE_SITE_VERIFICATION || '',
  areaServed: ['Sevilla', 'Provincia de Sevilla', 'Andalucía']
};
