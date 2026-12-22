// Genera la imagen del aro de colores que gira alrededor del botón del chat.
// Se corre a mano, una sola vez o cuando cambie el aro:  node scripts/generar-aro-chat.mjs
// El resultado se sube al repo (src/assets/chat/aro.webp); el build no procesa imágenes.
//
// Por qué una imagen: el aro era un conic-gradient recortado con mask-composite, girando sin
// parar. En teléfonos de gama baja (y en la emulación móvil de Lighthouse) ese degradado
// cónico se volvía a pintar en cada vuelta y bloqueaba el hilo principal más de un segundo:
// bajaba el rendimiento de todas las páginas con chat. Una imagen que gira con transform no
// se vuelve a pintar. Esta es la misma figura, calculada píxel a píxel:
//   - caja de 80 px (el botón mide 68 px y el aro sobresale 6 px por lado);
//   - aro de 3 px de grosor pegado al borde exterior (radios 40 y 37 px);
//   - degradado cónico desde arriba, en sentido horario, con los mismos 8 colores repartidos
//     a partes iguales e interpolados en sRGB, como hace el navegador.
// Se dibuja a 3× (240 px) con suavizado de bordes por submuestreo.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const COLORES = ['#4338CA', '#06B6D4', '#22D3EE', '#34D399', '#FBBF24', '#F472B6', '#7C3AED', '#4338CA'];
const CAJA = 80;
const R_EXT = 40;
const R_INT = 37;
const ESCALA = 3;
const LADO = CAJA * ESCALA;
const SUB = 4; // submuestras por eje

const rgb = COLORES.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
const tramos = COLORES.length - 1;

function colorEn(angulo) {
  // angulo: 0 arriba, crece en sentido horario, 0..1 vuelta
  const pos = angulo * tramos;
  const i = Math.min(tramos - 1, Math.floor(pos));
  const t = pos - i;
  return rgb[i].map((c, k) => c + (rgb[i + 1][k] - c) * t);
}

const datos = Buffer.alloc(LADO * LADO * 4);
const centro = CAJA / 2;
for (let y = 0; y < LADO; y++) {
  for (let x = 0; x < LADO; x++) {
    let dentro = 0;
    let r = 0, g = 0, b = 0;
    for (let sy = 0; sy < SUB; sy++) {
      for (let sx = 0; sx < SUB; sx++) {
        const px = (x + (sx + 0.5) / SUB) / ESCALA - centro;
        const py = (y + (sy + 0.5) / SUB) / ESCALA - centro;
        const d = Math.hypot(px, py);
        if (d > R_EXT || d < R_INT) continue;
        let a = Math.atan2(px, -py) / (2 * Math.PI);
        if (a < 0) a += 1;
        const c = colorEn(a);
        r += c[0]; g += c[1]; b += c[2];
        dentro++;
      }
    }
    const o = (y * LADO + x) * 4;
    if (dentro) {
      datos[o] = Math.round(r / dentro);
      datos[o + 1] = Math.round(g / dentro);
      datos[o + 2] = Math.round(b / dentro);
      datos[o + 3] = Math.round((255 * dentro) / (SUB * SUB));
    }
  }
}

mkdirSync('src/assets/chat', { recursive: true });
const salida = await sharp(datos, { raw: { width: LADO, height: LADO, channels: 4 } })
  .webp({ lossless: true, effort: 6 })
  .toFile('src/assets/chat/aro.webp');
console.log(`src/assets/chat/aro.webp: ${salida.width}×${salida.height}, ${salida.size} bytes`);
