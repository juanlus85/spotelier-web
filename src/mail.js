'use strict';
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const config = require('./config');

const DATA_DIR = path.join(__dirname, '..', 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.jsonl');

let transport = null;
if (process.env.SMTP_HOST) {
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || (Number(process.env.SMTP_PORT || 465) === 465)) === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    // Solo si el certificado del servidor de correo no coincide con SMTP_HOST (p. ej. «localhost» en Plesk)
    tls: process.env.SMTP_TLS_REJECT_UNAUTHORIZED === 'false' ? { rejectUnauthorized: false } : undefined
  });
}

/** Guarda siempre una copia de la solicitud en data/leads.jsonl (no se publica: data/ no es pública). */
function saveLead(lead) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.appendFileSync(LEADS_FILE, JSON.stringify(lead) + '\n', { mode: 0o600 });
  } catch (e) {
    console.error('[leads] No se pudo guardar la solicitud:', e.message);
  }
}

async function sendLead(lead) {
  saveLead(lead);
  if (!transport) {
    console.warn('[mail] SMTP no configurado: la solicitud solo se ha guardado en data/leads.jsonl');
    return false;
  }
  const to = process.env.MAIL_TO || config.email;
  const from = process.env.MAIL_FROM || `SPOTELIER Web <${process.env.SMTP_USER || config.email}>`;
  const rows = [
    ['Nombre', lead.name], ['Correo', lead.email], ['Teléfono', lead.phone], ['Empresa', lead.company],
    ['Tipo de alojamiento', lead.type], ['Servicio', lead.service], ['Idioma', lead.lang], ['Página', lead.page], ['Fecha', lead.date]
  ].filter(([, v]) => v);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMensaje:\n${lead.message}`;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const html = `<table style="font-family:Arial,sans-serif;font-size:14px;color:#383E42">${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5F666B">${k}</td><td>${esc(v)}</td></tr>`).join('')}</table>
<p style="font-family:Arial,sans-serif;font-size:14px;color:#383E42;white-space:pre-wrap;border-top:1px solid #DCDEDF;padding-top:12px">${esc(lead.message)}</p>`;
  await transport.sendMail({
    from, to, replyTo: `${lead.name} <${lead.email}>`,
    subject: `Nueva solicitud web: ${lead.service || 'Contacto'} | ${lead.name}`,
    text, html
  });
  return true;
}

module.exports = { sendLead };
