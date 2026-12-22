// /precios: los grupos de precios y sus notas. Lo usan la página (src/pages/precios.astro)
// y su versión Markdown (src/lib/markdown.ts), para que digan siempre lo mismo.
// Orden: primero "Hoteles" (PRECIOS_HOTEL), después "Otros negocios" (web, Visibilidad,
// Socio Tecnológico y paquetes generales).
// Los montos no se escriben aquí: llegan de src/data/precios.ts a través de los datos
// de cada oferta.

import { planesHotel } from './hoteles';
import { paginaDeModulo } from './paginasServicio';
import { paquetes } from './paquetes';
import { masServicios } from './masServicios';
import { planesWeb, renuevaWeb, notaMantenimiento } from './planesWeb';
import { textos as t } from './textos';
import { textosPaginas as tp } from './textosPaginas';

export interface FilaPrecio {
  concepto: string;
  /** Insignia junto al nombre: "Recomendado", "Oferta". */
  detalle?: string;
  monto: string;
  nota?: string;
  /** Página con el detalle: la fila lleva un enlace "Ver más →" hacia ella. */
  enlace?: { href: string };
}

export interface GrupoPrecios {
  /** Ancla de la sección en /precios. */
  id: string;
  /** "Hoteles" u "Otros negocios": rótulo sobre el título. */
  etiqueta: string;
  titulo: string;
  bajada?: string;
  filas: FilaPrecio[];
  /** Notas bajo la lista. */
  notas: string[];
}

const x = tp.precios;
const moduloDePlan = { 'asistente-reservas': 'asistente', 'reservas-directas': 'asistente', 'web-hotel': 'web', 'google-hotel': 'google' } as const;

export const gruposPrecios: GrupoPrecios[] = [
  {
    id: 'hoteles',
    etiqueta: x.hoteles,
    titulo: planesHotel.titulo,
    filas: planesHotel.planes.map((p) => ({
      concepto: p.nombre,
      detalle: p.insignia,
      monto: p.monto,
      nota: p.nota,
      enlace: { href: paginaDeModulo[moduloDePlan[p.id]] },
    })),
    notas: [planesHotel.notaSistema, planesHotel.notaWeb, planesHotel.notaGoogle],
  },
  {
    id: 'diseno-web',
    etiqueta: x.otros,
    titulo: x.web,
    bajada: x.webBajada,
    filas: [
      ...planesWeb.map((plan) => ({
        concepto: plan.nombre,
        monto: plan.precio,
        nota: `${plan.notaPago} · ${plan.mantenimiento}`,
        enlace: { href: '/otros-negocios#paginas-web' },
      })),
      { concepto: renuevaWeb.nombre, detalle: renuevaWeb.insignia, monto: renuevaWeb.precio, nota: renuevaWeb.notaPago, enlace: { href: '/otros-negocios#paginas-web' } },
    ],
    notas: [notaMantenimiento, renuevaWeb.notaHosting],
  },
  {
    id: 'mas-servicios',
    etiqueta: x.otros,
    titulo: x.masServicios,
    bajada: x.masServiciosBajada,
    filas: masServicios.map((m) => ({
      concepto: m.nombre,
      monto: m.precio,
      nota: m.notaPrecio,
      enlace: { href: m.id === 'visibilidad' ? '/otros-negocios#visibilidad-google' : '/otros-negocios#socio-tecnologico' },
    })),
    notas: masServicios.map((m) => m.notaAparte).filter(Boolean),
  },
  {
    id: 'paquetes',
    etiqueta: x.otros,
    titulo: x.paquetes,
    filas: paquetes.map((p) => ({
      concepto: p.nombre,
      detalle: p.insignia,
      monto: `${t.pkgDesde} ${p.instalacion}`,
      nota: `${t.pkgInstallWord} · ${p.mensual}`,
      enlace: { href: '/otros-negocios#automatizacion' },
    })),
    notas: [t.pkgPriceNote],
  },
];
