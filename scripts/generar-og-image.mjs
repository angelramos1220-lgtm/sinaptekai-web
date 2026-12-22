// Genera la imagen para redes (public/assets/og-image.jpg, 1200×630) a partir de
// scripts/og-image.html, con el Chrome o Edge instalado.
// Se corre a mano, cuando cambie la plantilla:  node scripts/generar-og-image.mjs
// El resultado se sube al repo; el build del sitio no genera imágenes.
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const NAVEGADORES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const exe = NAVEGADORES.find((p) => existsSync(p));
if (!exe) { console.error('No encontré Chrome ni Edge.'); process.exit(2); }

const plantilla = pathToFileURL(resolve('scripts/og-image.html')).href;
const temporal = mkdtempSync(join(tmpdir(), 'og-'));
const png = join(temporal, 'og.png');
const r = spawnSync(exe, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1200,630', '--virtual-time-budget=3000', '--user-data-dir=' + join(temporal, 'perfil'),
  '--allow-file-access-from-files', '--screenshot=' + png, plantilla], { stdio: 'inherit' });
if (r.status !== 0 || !existsSync(png)) { console.error('Chrome no generó la captura.'); process.exit(2); }

const salida = await sharp(png).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile('public/assets/og-image.jpg');
console.log(`public/assets/og-image.jpg: ${salida.width}×${salida.height}, ${salida.size} bytes`);
rmSync(temporal, { recursive: true, force: true });
