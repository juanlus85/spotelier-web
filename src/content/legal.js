'use strict';
/* Textos legales. Se construyen con los datos de src/config.js. Revísalos con tu asesoría antes de publicar. */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function data(c) {
  const addr = [c.address.street, [c.address.postalCode, c.address.locality].filter(Boolean).join(' '), 'España'].filter(Boolean).join(', ');
  return {
    holder: esc(c.legalName || c.tradeName),
    trade: esc(c.tradeName),
    taxId: esc(c.taxId),
    addr: esc(addr),
    email: esc(c.email),
    phone: esc(c.phone),
    registry: c.registry ? esc(c.registry) : '',
    site: esc(c.siteUrl.replace(/^https?:\/\//, ''))
  };
}

const docs = {
  es: {
    legal: (c) => { const d = data(c); return `
<p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web.</p>
<h2>Titular del sitio web</h2>
<ul>
  <li><strong>Titular:</strong> ${d.holder}</li>
  <li><strong>Nombre comercial:</strong> ${d.trade}</li>
  <li><strong>NIF:</strong> ${d.taxId}</li>
  <li><strong>Domicilio:</strong> ${d.addr}</li>
  <li><strong>Correo electrónico:</strong> <a href="mailto:${d.email}">${d.email}</a></li>
  ${d.phone ? `<li><strong>Teléfono:</strong> ${d.phone}</li>` : ''}
  ${d.registry ? `<li><strong>Datos registrales:</strong> ${d.registry}</li>` : ''}
</ul>
<h2>Objeto</h2>
<p>El sitio web ${d.site} informa sobre los servicios de gestión hotelera, gestión de apartamentos turísticos, consultoría e informes que presta ${d.trade}, y permite contactar con la empresa.</p>
<h2>Condiciones de uso</h2>
<p>El acceso al sitio web es gratuito y atribuye la condición de usuario, que se compromete a hacer un uso adecuado de los contenidos conforme a la ley, la buena fe y el orden público.</p>
<h2>Propiedad intelectual e industrial</h2>
<p>Los textos, diseños, logotipos, la marca ${d.trade} y el resto de contenidos de este sitio son titularidad de ${d.holder} o se utilizan con autorización. Queda prohibida su reproducción, distribución o transformación sin autorización expresa.</p>
<h2>Responsabilidad</h2>
<p>La información publicada tiene carácter general y orientativo y no constituye asesoramiento para un caso concreto. El titular no se responsabiliza de los daños derivados del uso de la información ni de las interrupciones del servicio ajenas a su control.</p>
<h2>Enlaces externos</h2>
<p>Los enlaces a sitios de terceros se ofrecen a título informativo. El titular no se responsabiliza de sus contenidos ni de sus políticas.</p>
<h2>Legislación aplicable</h2>
<p>Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Sevilla, salvo que la normativa aplicable a los consumidores establezca otro fuero.</p>`; },

    privacy: (c) => { const d = data(c); return `
<p>Esta política explica cómo tratamos los datos personales que nos facilita a través de ${d.site}, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).</p>
<h2>Responsable del tratamiento</h2>
<ul>
  <li><strong>Responsable:</strong> ${d.holder} (${d.trade})</li>
  <li><strong>NIF:</strong> ${d.taxId}</li>
  <li><strong>Domicilio:</strong> ${d.addr}</li>
  <li><strong>Contacto:</strong> <a href="mailto:${d.email}">${d.email}</a></li>
</ul>
<h2>Qué datos tratamos y para qué</h2>
<p>Los datos que nos envía mediante el formulario de contacto o por correo electrónico (nombre, correo, teléfono, empresa y el contenido de su mensaje) se usan exclusivamente para responder a su solicitud, preparar una propuesta y, si llega a contratar, gestionar la relación profesional.</p>
<h2>Base jurídica</h2>
<p>Su consentimiento al enviar el formulario (art. 6.1.a RGPD) y, en su caso, la aplicación de medidas precontractuales o la ejecución de un contrato (art. 6.1.b RGPD).</p>
<h2>Conservación</h2>
<p>Conservamos los datos el tiempo necesario para atender su solicitud. Si no se inicia una relación profesional, los eliminamos en un plazo máximo de dos años. Si la hay, se conservan mientras dure y durante los plazos legales posteriores.</p>
<h2>Destinatarios</h2>
<p>No cedemos sus datos a terceros salvo obligación legal. Los proveedores de alojamiento web y de correo electrónico acceden a ellos solo para prestarnos su servicio, como encargados del tratamiento y con las garantías del RGPD. No se realizan transferencias internacionales de datos fuera del Espacio Económico Europeo.</p>
<h2>Sus derechos</h2>
<p>Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, y retirar su consentimiento en cualquier momento, escribiendo a <a href="mailto:${d.email}">${d.email}</a>. Si considera que no hemos atendido correctamente su solicitud, puede presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).</p>
<h2>Seguridad</h2>
<p>Aplicamos medidas técnicas y organizativas adecuadas: conexión cifrada (HTTPS), acceso restringido a los datos y proveedores que cumplen la normativa europea.</p>`; },

    cookies: (c) => { const d = data(c); return `
<p>Este sitio web <strong>no utiliza cookies</strong> propias ni de terceros con fines analíticos, publicitarios o de seguimiento, y no incorpora servicios externos que las instalen (mapas, vídeos o redes sociales integrados).</p>
<p>Por ese motivo no se muestra un aviso de consentimiento de cookies. Si en el futuro se incorporan herramientas que las utilicen, esta política se actualizará y se le pedirá su consentimiento antes de instalarlas.</p>
<p>Para cualquier duda puede escribirnos a <a href="mailto:${d.email}">${d.email}</a>.</p>`; }
  },

  en: {
    legal: (c) => { const d = data(c); return `
<p class="note">This is a translation for convenience. In case of discrepancy, the <a href="/aviso-legal">Spanish version</a> prevails.</p>
<p>In compliance with Article 10 of Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the details of the owner of this website are as follows.</p>
<h2>Website owner</h2>
<ul>
  <li><strong>Owner:</strong> ${d.holder}</li>
  <li><strong>Trade name:</strong> ${d.trade}</li>
  <li><strong>Tax ID (NIF):</strong> ${d.taxId}</li>
  <li><strong>Address:</strong> ${d.addr}</li>
  <li><strong>Email:</strong> <a href="mailto:${d.email}">${d.email}</a></li>
  ${d.phone ? `<li><strong>Phone:</strong> ${d.phone}</li>` : ''}
  ${d.registry ? `<li><strong>Registry details:</strong> ${d.registry}</li>` : ''}
</ul>
<h2>Purpose</h2>
<p>The website ${d.site} provides information about the hotel management, tourist apartment management, consulting and reporting services offered by ${d.trade}, and allows visitors to contact the company.</p>
<h2>Terms of use</h2>
<p>Access to the website is free of charge. Users undertake to use its content appropriately, in accordance with the law, good faith and public order.</p>
<h2>Intellectual and industrial property</h2>
<p>The texts, designs, logos, the ${d.trade} brand and all other content on this website belong to ${d.holder} or are used with permission. Reproduction, distribution or transformation without express authorisation is prohibited.</p>
<h2>Liability</h2>
<p>The information published is general and indicative and does not constitute advice for any specific case. The owner is not liable for damages arising from its use or for service interruptions beyond their control.</p>
<h2>External links</h2>
<p>Links to third-party sites are provided for information only. The owner is not responsible for their content or policies.</p>
<h2>Governing law</h2>
<p>This legal notice is governed by Spanish law. The parties submit to the courts of Seville, unless consumer protection rules establish a different jurisdiction.</p>`; },

    privacy: (c) => { const d = data(c); return `
<p class="note">This is a translation for convenience. In case of discrepancy, the <a href="/politica-privacidad">Spanish version</a> prevails.</p>
<p>This policy explains how we process the personal data you provide through ${d.site}, in accordance with Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD).</p>
<h2>Data controller</h2>
<ul>
  <li><strong>Controller:</strong> ${d.holder} (${d.trade})</li>
  <li><strong>Tax ID (NIF):</strong> ${d.taxId}</li>
  <li><strong>Address:</strong> ${d.addr}</li>
  <li><strong>Contact:</strong> <a href="mailto:${d.email}">${d.email}</a></li>
</ul>
<h2>What data we process and why</h2>
<p>The data you send through the contact form or by email (name, email, phone, company and your message) is used only to answer your request, prepare a proposal and, if you become a client, manage the professional relationship.</p>
<h2>Legal basis</h2>
<p>Your consent when submitting the form (Art. 6.1.a GDPR) and, where applicable, pre-contractual measures or the performance of a contract (Art. 6.1.b GDPR).</p>
<h2>Retention</h2>
<p>We keep the data as long as needed to handle your request. If no professional relationship follows, we delete it within two years at most. If it does, we keep it for its duration and the legal periods thereafter.</p>
<h2>Recipients</h2>
<p>We do not share your data with third parties unless legally required. Our web hosting and email providers access it only to provide their service, as data processors under GDPR safeguards. No data is transferred outside the European Economic Area.</p>
<h2>Your rights</h2>
<p>You may exercise your rights of access, rectification, erasure, objection, restriction and portability, and withdraw your consent at any time, by writing to <a href="mailto:${d.email}">${d.email}</a>. You may also lodge a complaint with the Spanish Data Protection Agency (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).</p>
<h2>Security</h2>
<p>We apply appropriate technical and organisational measures: encrypted connection (HTTPS), restricted access to data and providers that comply with European regulations.</p>`; },

    cookies: (c) => { const d = data(c); return `
<p>This website <strong>does not use cookies</strong>, whether its own or third-party, for analytics, advertising or tracking, and does not embed external services that set them (maps, videos or social media widgets).</p>
<p>That is why no cookie consent banner is shown. If tools that use cookies are added in the future, this policy will be updated and your consent will be requested before they are set.</p>
<p>For any questions, write to <a href="mailto:${d.email}">${d.email}</a>.</p>`; }
  }
};

module.exports = docs;
