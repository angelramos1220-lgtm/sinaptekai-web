// Worker del hero en modo estático (táctil o movimiento reducido): recibe los dos lienzos
// transferidos (OffscreenCanvas) y las medidas del hero, y dibuja con el mismo código de
// src/scripts/hero.js, fuera del hilo principal. La página le avisa cuando cambian las
// medidas, y él le avisa dónde colocar el lienzo del diagrama.
import { iniciarHero } from './hero.js';

let medidas = null;
let alCambiar = null;

self.onmessage = (e) => {
  const d = e.data;
  if (d.tipo === 'inicio') {
    medidas = d.medidas;
    iniciarHero(d.config, {
      canvas: d.canvas,
      flowCanvas: d.flowCanvas,
      interactivo: false,
      medir: () => medidas,
      crearLienzo: (w, h) => new OffscreenCanvas(w, h),
      tamanoLienzo: () => {},
      colocarDiagrama: (caja) => self.postMessage({ tipo: 'diagrama', caja }),
      alRedimensionar: (cb) => { alCambiar = cb; },
      depuracion: (fn) => { self.__depurar = fn; },
    });
  } else if (d.tipo === 'medidas') {
    medidas = d.medidas;
    if (alCambiar) alCambiar();
  } else if (d.tipo === 'depurar' && self.__depurar) {
    self.postMessage({ tipo: 'depuracion', datos: self.__depurar() });
  }
};
