// Arranque del hero en la página (lo llama src/components/Hero.astro).
import { iniciarHero, heroAnimado, medirHero, colocarDiagrama, observarAncho } from './hero.js';
// La constelación es decorativa: se dibuja cuando la página ya terminó de cargar y el
// navegador está libre. El texto, los botones y el espacio del diagrama están en el HTML
// desde el principio: nada se mueve al aparecer.
//
// Modo estático (táctil o movimiento reducido): si el navegador lo admite, los lienzos se
// transfieren a un worker (src/scripts/hero-worker.js) que dibuja fuera del hilo principal.
// En un teléfono lento ese dibujo hacía esperar a la página casi medio segundo. Si no lo
// admite, se dibuja aquí, igual que en el modo animado de escritorio.

/** ¿Admite workers de tipo módulo? (sin eso no se puede transferir el lienzo con seguridad) */
function workerModulo() {
  let admite = false;
  try {
    const url = URL.createObjectURL(new Blob([''], { type: 'text/javascript' }));
    new Worker(url, { get type() { admite = true; return 'module'; } }).terminate();
    URL.revokeObjectURL(url);
  } catch (e) { admite = false; }
  return admite;
}

function enWorker(config, canvas, flowCanvas) {
  const worker = new Worker(new URL('./hero-worker.js', import.meta.url), { type: 'module' });
  const lienzo = canvas.transferControlToOffscreen();
  const diagrama = flowCanvas.transferControlToOffscreen();
  worker.onmessage = (e) => {
    if (e.data.tipo === 'diagrama') colocarDiagrama(flowCanvas, e.data.caja);
    else if (e.data.tipo === 'depuracion') window.__heroDepuracion = e.data.datos;
  };
  worker.postMessage({ tipo: 'inicio', config, canvas: lienzo, flowCanvas: diagrama, medidas: medirHero() }, [lienzo, diagrama]);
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
    if (!heroAnimado() && flowCanvas && 'transferControlToOffscreen' in canvas && workerModulo()) {
      try { enWorker(config, canvas, flowCanvas); return; } catch (e) { /* no se transfirió: se dibuja aquí */ }
    }
    iniciarHero(config);
  };
  const cuandoLibre = () => ('requestIdleCallback' in window ? window.requestIdleCallback(arrancar, { timeout: 1500 }) : window.setTimeout(arrancar, 200));
  if (document.readyState === 'complete') cuandoLibre();
  else window.addEventListener('load', cuandoLibre, { once: true });
}
