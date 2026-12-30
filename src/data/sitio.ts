// Mapa del sitio: de aquí salen el menú, el footer, la 404, el sitemap y llms.txt.

import { textos } from './textos';
import { textosPaginas } from './textosPaginas';
import { paginasServicio } from './paginasServicio';
import { servicios } from './servicios';

export interface Enlace {
  href: string;
  texto: string;
}

export interface GrupoEnlaces {
  titulo: string;
  enlaces: Enlace[];
}

/** Las 3 páginas de los módulos para hoteles, en orden. */
export const enlacesHoteles: Enlace[] = paginasServicio.map((p) => ({ href: p.ruta, texto: p.menu }));

/** Submenú "Soluciones": dos grupos. */
export const gruposSoluciones: GrupoEnlaces[] = [
  { titulo: textosPaginas.grupoHoteles, enlaces: enlacesHoteles },
  {
    titulo: textosPaginas.grupoOtros,
    enlaces: [
      { href: '/otros-negocios#paginas-web', texto: textosPaginas.menuWebOtros },
      { href: '/otros-negocios', texto: textosPaginas.menuOtrosServicios },
    ],
  },
];

/** Resto del menú principal, después de "Soluciones". */
export const enlacesMenu: Enlace[] = [
  { href: '/casos', texto: textos.casoLabel },
  { href: '/precios', texto: textosPaginas.menuPrecios },
  { href: '/#como-funciona', texto: textos.navHow },
  { href: '/#contacto', texto: textos.navContact },
];

/** Columna "Otros negocios" del footer: los servicios de /otros-negocios. */
export const enlacesOtros: Enlace[] = [
  ...servicios.map((s) => ({ href: `/otros-negocios#${s.ancla}`, texto: s.titulo })),
  { href: '/otros-negocios', texto: textosPaginas.menuOtrosServicios },
];

/** Columna "Enlaces" del footer. "Recursos" (el checklist gratuito) está en /otros-negocios. */
export const enlacesPie: Enlace[] = [
  { href: '/#inicio', texto: textos.navHome },
  { href: '/casos', texto: textos.casoLabel },
  { href: '/precios', texto: textosPaginas.menuPrecios },
  { href: '/guias', texto: textosPaginas.guias.etiqueta },
  { href: '/#como-funciona', texto: textos.navHow },
  { href: '/otros-negocios#recursos', texto: textos.navResources },
  { href: '/#contacto', texto: textos.navContact },
];

export const enlacesLegales: Enlace[] = [
  { href: '/privacidad', texto: textos.footPrivacidad },
  { href: '/terminos', texto: textos.footTerminos },
];

/** Páginas que van al sitemap (rutas limpias, sin .html). La de gracias y la 404 no van.
    Cada guía la agrega src/pages/sitemap.xml.ts, con su fecha de actualización. */
export const rutasSitemap: { ruta: string; prioridad: string; frecuencia: string; /** Fecha del último cambio (AAAA-MM-DD). Sin ella se usa la fecha de publicación. */ actualizado?: string }[] = [
  { ruta: '/', prioridad: '1.0', frecuencia: 'weekly' },
  ...paginasServicio.map((p) => ({ ruta: p.ruta, prioridad: '0.9', frecuencia: 'monthly' })),
  { ruta: '/casos', prioridad: '0.8', frecuencia: 'monthly' },
  { ruta: '/precios', prioridad: '0.8', frecuencia: 'monthly' },
  { ruta: '/guias', prioridad: '0.7', frecuencia: 'monthly' },
  { ruta: '/otros-negocios', prioridad: '0.6', frecuencia: 'monthly' },
  // Contenido fijo: al cambiar el texto legal o la página del bot, actualizar su fecha.
  { ruta: '/privacidad', prioridad: '0.3', frecuencia: 'yearly', actualizado: '2026-09-01' },
  { ruta: '/terminos', prioridad: '0.3', frecuencia: 'yearly', actualizado: '2026-09-01' },
  { ruta: '/bot', prioridad: '0.3', frecuencia: 'yearly', actualizado: '2026-08-14' },
];
