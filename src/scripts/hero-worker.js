// Worker del hero en modo estático (táctil o movimiento reducido): dibuja la constelación y
// el diagrama con el mismo código de src/scripts/hero.js, fuera del hilo principal, en dos
// OffscreenCanvas PROPIOS (no transferidos desde la página). Al terminar le pasa a la página
// las dos imágenes (ImageBitmap), que las muestra en sus <canvas> normales con el contexto
// "bitmaprenderer": sin dibujar nada en el hilo principal.
//
// Por qué no transferControlToOffscreen: un lienzo transferido queda enganchado al compositor
// como una superficie aparte, y en Android de gama de entrada (medido en un Redmi, diciembre
// de 2026) eso hacía descartar ~16 % de los frames al deslizar la portada, contra 0,6 % con
// lienzos normales.
import { iniciarHero } from './hero.js';

let medidas = null;
let alCambiar = null;

self.onmessage = (e) => {
  const d = e.data;
  if (d.tipo === 'inicio') {
    medidas = d.medidas;
    const cielo = new OffscreenCanvas(1, 1);
    const diagrama = new OffscreenCanvas(1, 1);
    iniciarHero(d.config, {
      canvas: cielo,
      flowCanvas: diagrama,
      interactivo: false,
      medir: () => medidas,
      crearLienzo: (w, h) => new OffscreenCanvas(w, h),
      tamanoLienzo: () => {},
      colocarDiagrama: (caja) => self.postMessage({ tipo: 'diagrama', caja }),
      alRedimensionar: (cb) => { alCambiar = cb; },
      // Al terminar cada dibujo: las dos imágenes a la página (se transfieren, sin copiarlas).
      publicar: () => {
        const imagenes = { cielo: cielo.transferToImageBitmap(), diagrama: diagrama.transferToImageBitmap() };
        self.postMessage({ tipo: 'imagenes', ...imagenes }, [imagenes.cielo, imagenes.diagrama]);
      },
      depuracion: (fn) => { self.__depurar = fn; },
    });
  } else if (d.tipo === 'medidas') {
    medidas = d.medidas;
    if (alCambiar) alCambiar();
  } else if (d.tipo === 'depurar' && self.__depurar) {
    self.postMessage({ tipo: 'depuracion', datos: self.__depurar() });
  }
};
