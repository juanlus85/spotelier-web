'use strict';
/* Prueba rápida: arranca la web en un puerto libre y comprueba todas las rutas. Uso: npm test */
const { spawn } = require('child_process');
const path = require('path');
const { routes } = require('../src/site');

const PORT = 3999;
const child = spawn(process.execPath, [path.join(__dirname, '..', 'app.js')], { env: { ...process.env, PORT, NODE_ENV: 'test' }, stdio: 'ignore' });

async function check(url, expected) {
  const res = await fetch(`http://localhost:${PORT}${url}`, { redirect: 'manual' });
  const ok = res.status === expected;
  console.log(`${ok ? 'OK ' : 'ERR'} ${res.status} ${url}`);
  return ok;
}

setTimeout(async () => {
  let ok = true;
  try {
    for (const p of routes.keys()) ok = (await check(p, 200)) && ok;
    for (const [u, s] of [['/sitemap.xml', 200], ['/robots.txt', 200], ['/css/site.css', 200], ['/no-existe', 404], ['/nosotros/', 301]]) ok = (await check(u, s)) && ok;
  } catch (e) { console.error(e); ok = false; }
  child.kill();
  console.log(ok ? '\nTodo correcto.' : '\nHay errores.');
  process.exit(ok ? 0 : 1);
}, 1200);
