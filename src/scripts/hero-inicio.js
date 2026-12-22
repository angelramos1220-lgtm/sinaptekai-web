// Arranque del hero en la página (lo llama src/components/Hero.astro).
import { iniciarHero, heroAnimado, medirHero, colocarDiagrama, observarAncho } from './hero.js';
// La constelación es decorativa: se dibuja cuando la página ya terminó de cargar y el
// navegador está libre. El texto, los botones y el espacio del diagrama están en el HTML
// desde el principio: nada se mueve al aparecer.
//
// Modo estático (táctil o movimiento reducido): si el navegador lo admite, un worker
// (src/scripts/hero-worker.js) dibuja en sus propios OffscreenCanvas y le pasa a la página
// las imágenes terminadas, que se muestran en los <canvas> normales con "bitmaprenderer".
// Así el dibujo no bloquea la página (en un teléfono lento hacía esperar casi medio
// segundo) y los lienzos siguen siendo lienzos normales para el compositor: transferirlos
// con transferControlToOffscreen trababa el deslizamiento en Android de gama de entrada.
// Si el navegador no lo admite, o el worker falla, se dibuja aquí, igual que en el modo
// animado de escritorio.

/** ¿Admite workers de tipo módulo? */
function workerModulo() {
  let admite = false;
  try {
    const url = URL.createObjectURL(new Blob([''], { type: 'text/javascript' }));
    new Worker(url, { get type() { admite = true; return 'module'; } }).terminate();
    URL.revokeObjectURL(url);
  } catch (e) { admite = false; }
  return admite;
}

/** ¿Puede el worker dibujar y la página mostrar sus imágenes? */
function admiteImagenesDeWorker() {
  try {
    return typeof OffscreenCanvas !== 'undefined' && 'transferToImageBitmap' in OffscreenCanvas.prototype &&
      !!document.createElement('canvas').getContext('bitmaprenderer') && workerModulo();
  } catch (e) { return false; }
}

function enWorker(config, canvas, flowCanvas) {
  const worker = new Worker(new URL('./hero-worker.js', import.meta.url), { type: 'module' });
  // El contexto "bitmaprenderer" se pide recién con la primera imagen: si el worker falla
  // antes, los lienzos siguen libres para dibujar aquí.
  let cielo = null;
  let diagrama = null;
  let recibio = false;
  worker.onmessage = (e) => {
    const d = e.data;
    if (d.tipo === 'imagenes') {
      recibio = true;
      cielo = cielo || canvas.getContext('bitmaprenderer');
      diagrama = diagrama || flowCanvas.getContext('bitmaprenderer');
      cielo.transferFromImageBitmap(d.cielo);
      diagrama.transferFromImageBitmap(d.diagrama);
    } else if (d.tipo === 'diagrama') colocarDiagrama(flowCanvas, d.caja);
    else if (d.tipo === 'depuracion') window.__heroDepuracion = d.datos;
  };
  worker.onerror = () => {
    worker.terminate();
    if (!recibio) iniciarHero(config);
  };
  worker.postMessage({ tipo: 'inicio', config, medidas: medirHero() });
  // Solo se avisa (y el worker redibuja) si cambió el ANCHO. En Android la barra de
  // direcciones aparece y desaparece al deslizar y cambia el alto de la ventana: eso no
  // debe redibujar nada. Además, un aviso único cuando terminan de cargar las fuentes
  // (pueden mover el hueco del diagrama unos píxeles).
  observarAncho(() => worker.postMessage({ tipo: 'medidas', medidas: medirHero() }));
  window.__heroConstellationDebug = () => { worker.postMessage({ tipo: 'depurar' }); return { mode: 'static', worker: true, ultimo: window.__heroDepuracion }; };
}

export function iniciarHeroEnPagina() {
  const canvas = document.getElementById('hero-constellation');
  const flowCanvas = document.getElementById('hero-flow');
  if (!canvas) return;
  const config = JSON.parse(canvas.dataset.flow || '{"nodos":[],"rutas":[]}');
  const arrancar = () => {
    if (!heroAnimado() && flowCanvas && admiteImagenesDeWorker()) {
      try { enWorker(config, canvas, flowCanvas); return; } catch (e) { /* sin worker: se dibuja aquí */ }
    }
    iniciarHero(config);
  };
  const cuandoLibre = () => ('requestIdleCallback' in window ? window.requestIdleCallback(arrancar, { timeout: 1500 }) : window.setTimeout(arrancar, 200));
  if (document.readyState === 'complete') cuandoLibre();
  else window.addEventListener('load', cuandoLibre, { once: true });
}
