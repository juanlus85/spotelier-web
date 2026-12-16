# spotelier.es

Web corporativa de **SPOTELIER | Hospitality Management & Advisory** (Sevilla), bilingüe (español e inglés).

- Node.js 20 o superior con Express. Las páginas se generan en el servidor, sin frameworks en el navegador: cargan rápido y Google las lee completas.
- SEO local para Sevilla: URLs y títulos con la palabra clave, datos estructurados (LocalBusiness/ProfessionalService, Service, FAQPage, BreadcrumbList, Article), hreflang es/en, `sitemap.xml` y `robots.txt` automáticos, y etiquetas Open Graph.
- Formulario de contacto con envío por SMTP, copia en `data/leads.jsonl`, campo trampa antispam, control de tiempo, límite de envíos y consentimiento RGPD.
- Sin cookies ni analítica de terceros, así que no necesita banner de cookies.
- Identidad SPOTELIER: Jost y Bodoni Moda alojadas en el propio servidor, y paleta antracita RAL 7016, oro y blanco.

## Estructura

```
app.js                  Arranque (archivo de inicio en Plesk)
src/config.js           Datos de empresa: dirección, teléfono, correo, redes
src/content/es.js       Textos en español (páginas, menús, formulario)
src/content/en.js       Textos en inglés
src/content/articles.js Artículos de la sección Recursos (es + en)
src/content/legal.js    Aviso legal, privacidad y cookies
src/render.js           Plantillas HTML y datos estructurados
src/seo.js              sitemap.xml y robots.txt
src/mail.js             Envío del formulario
public/                 CSS, JS, fuentes, logotipos e iconos (raíz de documentos)
data/                   Solicitudes recibidas (no se publica ni se sube a Git)
```

## Probar en local

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # comprueba que todas las páginas responden
```

## Publicar en GitHub

```bash
git remote add origin git@github.com:juanlus85/spotelier-web.git
git push -u origin main
```

## Desplegar en Plesk (Git + Node.js)

### 1. Dominio y SSL
1. En **Sitios web y dominios > spotelier.es > SSL/TLS**, instala un certificado Let's Encrypt para `spotelier.es` y `www.spotelier.es`.
2. En **Configuración de hosting**, activa la **redirección 301 permanente de HTTP a HTTPS** y elige `spotelier.es` (sin www) como **dominio preferido**. La aplicación también redirige `www` a la versión sin `www`.

### 2. Git
1. **Git > Añadir repositorio > Repositorio remoto**: `git@github.com:juanlus85/spotelier-web.git` (o la URL HTTPS si el repositorio es público).
2. Si el repositorio es privado, copia la clave SSH pública que muestra Plesk y añádela en GitHub como **Deploy key**, en *Settings > Deploy keys*, de solo lectura.
3. **Ruta de despliegue**: `/httpdocs`. **Modo**: automático.
4. Copia la **URL del webhook** que muestra Plesk y añádela en GitHub, en *Settings > Webhooks*, con *Content type* `application/json`, evento *push*. Así cada `git push` actualiza la web.
5. En **Acciones de despliegue adicionales** escribe lo siguiente (ajusta `22` a la versión de Node.js instalada en Plesk):

```bash
export PATH=/opt/plesk/node/22/bin:$PATH
npm ci --omit=dev
mkdir -p tmp && touch tmp/restart.txt
```

### 3. Node.js
En **Node.js** del dominio:

| Opción | Valor |
| --- | --- |
| Versión de Node.js | 20 o superior (recomendado 22) |
| Gestor de paquetes | npm |
| Raíz de documentos | `/httpdocs/public` |
| Modo de aplicación | production |
| Raíz de la aplicación | `/httpdocs` |
| Archivo de inicio | `app.js` |

En **Variables de entorno personalizadas** añade al menos:

```
NODE_ENV=production
SITE_URL=https://spotelier.es
SMTP_HOST=...           # servidor de correo de info@spotelier.es
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@spotelier.es
SMTP_PASS=...
MAIL_TO=info@spotelier.es
```

Pulsa **Instalar con npm** la primera vez y después **Habilitar Node.js** y **Reiniciar aplicación**. En `.env.example` tienes todas las variables posibles. También puedes crear un archivo `.env` en `/httpdocs` por SSH, que nunca se sube a Git.

> El correo: si `info@spotelier.es` está alojado en el mismo Plesk, usa como `SMTP_HOST` el nombre del servidor para el que es válido el certificado de correo. Si usas `localhost`, añade `SMTP_TLS_REJECT_UNAUTHORIZED=false`. Si el SMTP no está configurado, las solicitudes no se pierden: quedan guardadas en `data/leads.jsonl`.

### 4. Comprobar
- `https://spotelier.es/healthz` debe responder `ok`.
- Envía una solicitud de prueba desde `/contacto` y revisa el buzón.

## Editar contenidos

- **Textos**: `src/content/es.js` y `src/content/en.js`. Cada página tiene `title` y `description` (lo que muestra Google), `h1`, `lead` y bloques. Conviene que los títulos no pasen de 60 caracteres y las descripciones, de 155.
- **Nuevo artículo**: copia un bloque en `src/content/articles.js` con su versión `es` y `en`. Aparece automáticamente en Recursos, en la portada y en el sitemap.
- **Datos de empresa**: `src/config.js`, o variables de entorno.
- Haz `git push` y Plesk lo despliega.

## SEO local: lista de tareas fuera de la web

1. **Google Business Profile**: es lo que más pesa para salir en el mapa de Google en Sevilla. Crea la ficha eligiendo la categoría principal que mejor encaje entre las que ofrece Google (busca «hotel», «consultor» o «gestión») y la dirección *Calle Adriano, 6, 41001 Sevilla*. Usa el teléfono *+34 655 432 612* y la web `https://spotelier.es`. Pide reseñas a los primeros clientes. Después pon el enlace de la ficha en `GOOGLE_BUSINESS_URL`.
2. **Google Search Console**: verifica el dominio (por DNS, o con `GOOGLE_SITE_VERIFICATION`) y envía `https://spotelier.es/sitemap.xml`. Haz lo mismo en Bing Webmaster Tools.
3. **Datos idénticos en todas partes (NAP)**: nombre, dirección y teléfono escritos igual que en la web en LinkedIn, directorios de empresas, asociaciones hoteleras y colegios profesionales.
4. **Enlaces locales**: asociaciones de hosteleros y de apartamentos turísticos de Sevilla, la universidad, medios del sector y colaboradores.
5. **Contenido**: publica un artículo al mes en Recursos sobre preguntas reales de propietarios en Sevilla.
6. **Coordenadas**: comprueba en Google Maps la latitud y longitud exactas de la oficina y ajústalas en `GEO_LAT` y `GEO_LNG`.

## Textos legales

`src/content/legal.js` genera el aviso legal, la política de privacidad y la de cookies con los datos de `src/config.js`. Son una base correcta para una web informativa sin cookies, pero conviene que los revise tu asesoría antes de publicar.

## Créditos fotográficos

Las fotografías proceden de [Unsplash](https://unsplash.com) y se usan bajo la Licencia Unsplash, que permite el uso comercial sin atribución obligatoria. Se recomienda sustituirlas con el tiempo por fotos propias de los establecimientos gestionados.

| Archivo (`public/img/photos/`) | Lugar | Autor en Unsplash |
| --- | --- | --- |
| `hero-plaza-espana` | Plaza de España, Sevilla | Alex Robertson |
| `patio-casa-pilatos` | Casa de Pilatos, Sevilla | Vik Molina |
| `consultoria-columnas` | Plaza de España, Sevilla | Luis Gonçalves |
| `informes-alcazar` | Real Alcázar, Sevilla | Salvador Torres |
| `alcazar-jardin` | Real Alcázar, Sevilla | Lianhao Qu |
| `apartamentos-patio` | Patio en Sevilla | Aleksandra (@lksndrmk) |
| `hotel-habitacion` | Habitación de hotel | Anna Rafal |
| `habitacion-luz` | Habitación de hotel | Christopher Stites |

Para cambiar una foto, sustituye los archivos con el mismo nombre y tamaños (`-600`, `-1000`, `-1600`… en `.jpg` y `.webp`).
