#!/usr/bin/env node
/*
 * scripts/indexnow.js — avisa a Bing (IndexNow) de las páginas del sitemap de producción.
 *
 *   npm run indexnow                  envía el aviso
 *   npm run indexnow -- --simular     muestra qué enviaría, sin enviar nada
 *
 * SOLO cuando Arturo lo pida, después de publicar un cambio en https://synaptekai.tech.
 * Nunca automático: no lo llaman ni el build, ni verificar.js, ni Docker. El dominio está fijo:
 * no se puede usar con el sitio de prueba ni con localhost.
 *
 * La clave es el nombre del archivo public/<32 hexadecimales>.txt. No es un secreto: IndexNow
 * exige que sea pública, porque así comprueba que quien avisa controla el dominio.
 */
const fs = require('fs');
const path = require('path');

const SITIO = 'https://synaptekai.tech';
const SIMULAR = process.argv.includes('--simular');
const salir = (mensaje) => { console.error('ERROR: ' + mensaje + '\nNo se envió nada.'); process.exit(1); };

(async () => {
  const claves = fs.readdirSync(path.resolve(__dirname, '../public')).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f)).map((f) => f.slice(0, -4));
  if (claves.length !== 1) salir('en public/ tiene que haber un solo archivo de clave (hay ' + claves.length + ').');
  const clave = claves[0];
  const ubicacion = SITIO + '/' + clave + '.txt';

  const mapa = await fetch(SITIO + '/sitemap.xml');
  if (!mapa.ok) salir('el sitemap responde ' + mapa.status + '.');
  const urls = Array.from((await mapa.text()).matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
  if (!urls.length || !urls.every((u) => u === SITIO + '/' || u.startsWith(SITIO + '/'))) salir('el sitemap está vacío o tiene URLs de otro dominio.');
  console.log(urls.length + ' URLs del sitemap de producción:\n' + urls.map((u) => '  ' + u).join('\n'));

  const archivo = await fetch(ubicacion);
  const publicada = archivo.ok && (await archivo.text()).trim() === clave;
  console.log('Archivo de clave en producción: ' + (publicada ? 'correcto' : 'no está (responde ' + archivo.status + ')'));
  if (SIMULAR) return console.log('Simulación: no se envió nada.');
  if (!publicada) salir('falta publicar el archivo de clave en producción (' + ubicacion + ').');

  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITIO).host, key: clave, keyLocation: ubicacion, urlList: urls }),
  });
  // 200: recibido. 202: recibido, falta que validen la clave. Lo demás es un error.
  if (r.status !== 200 && r.status !== 202) { console.error('ERROR: IndexNow respondió ' + r.status + ' ' + (await r.text()).slice(0, 300)); process.exit(1); }
  console.log('Aviso enviado (respuesta ' + r.status + ').');
})().catch((e) => { console.error('ERROR: ' + e.message); process.exit(1); });
