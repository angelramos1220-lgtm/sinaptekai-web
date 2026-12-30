// Páginas de los módulos para hoteles (/hoteles/…). Una entrada por página.
//
// Regla: aquí no se inventa nada. Las viñetas son las de los módulos (src/data/hoteles.ts),
// los precios salen de src/data/precios.ts (hotel) y las preguntas frecuentes solo repiten
// hechos que el sitio ya afirma. Todo texto nuevo de este archivo está listado en
// docs/textos-nuevos.md.
//
// Para agregar una página: una entrada nueva aquí (con su slug) y, si lleva contenido
// propio, su caso en src/pages/hoteles/[slug].astro.

import { moduloPorId, planesHotel, preguntasHotel, type PlanHotel, type ModuloId } from './hoteles';
import { textos } from './textos';
import type { CasoId } from './casos';
import { precios } from './precios';
import { soles, porMes, rangoSoles } from '../lib/formato';

export type PaginaServicioSlug = 'asistente-whatsapp' | 'pagina-web' | 'google';

export interface BloqueIncluye {
  titulo?: string;
  texto?: string;
  vinetas: readonly string[];
}

export interface LineaPrecio {
  concepto: string;
  monto: string;
  nota?: string;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
  /** Enlace que se muestra después de la respuesta (las guías). */
  enlace?: { texto: string; url: string };
}

/** Oferta para los datos estructurados (schema.org/Offer), en soles. */
export interface Oferta {
  nombre: string;
  descripcion: string;
  precio: number;
  /** Texto de la unidad: "instalación", "al mes", "pago único". */
  unidad: string;
}

export interface PaginaServicio {
  slug: PaginaServicioSlug;
  ruta: string;
  /** Módulo del sistema que presenta la página. */
  modulo: ModuloId;
  /** Texto en el menú y en el footer. */
  menu: string;
  /** Rótulo pequeño sobre el título. */
  etiqueta: string;
  titulo: string;
  bajada: string;
  seo: { titulo: string; descripcion: string };
  /** Valor del parámetro "origen" del evento contacto_whatsapp en esta página. */
  origen: string;
  mensajeWhatsApp: string;
  incluye: BloqueIncluye[];
  /** Planes que se muestran como tarjetas en "Precio". */
  planes: PlanHotel[];
  /** Notas bajo el precio. */
  notasPrecio: string[];
  /** Casos que se muestran en "En uso en". Vacío = la sección no aparece. */
  enUso: CasoId[];
  faqs: PreguntaFrecuente[];
  ofertas: Oferta[];
}

const h = precios.hotel;
const plan = (id: PlanHotel['id']) => planesHotel.planes.find((p) => p.id === id)!;
const q = preguntasHotel;

/** Ofertas del plan para los datos estructurados. */
const ofertasDe = (p: PlanHotel, descripcion: string): Oferta[] =>
  p.ofertas.map((o) => ({
    nombre: o.concepto === 'cuota mensual' ? `${p.nombre}: cuota mensual` : p.nombre,
    descripcion,
    precio: o.precio,
    unidad: o.unidad,
  }));

// Preguntas ya publicadas en las páginas de servicio anteriores (aprobadas el 04/10/2026),
// para las páginas donde las de la portada para hoteles no alcanzan.
const previas = {
  dominio: {
    pregunta: '¿A nombre de quién quedan el dominio y el hosting?',
    respuesta: 'A nombre de tu hotel. Nosotros los configuramos y gestionamos, y se pagan directo al proveedor: son tuyos de verdad, aunque mañana cambies de proveedor.',
  },
  googleWeb: {
    pregunta: '¿La web queda preparada para Google?',
    respuesta: 'Sí. Son webs rápidas y a medida, preparadas para Google y para asistentes de IA, con WhatsApp directo y medición de cada contacto.',
  },
  resenas: {
    pregunta: '¿Cómo consiguen más reseñas?',
    respuesta: 'Con tarjetas QR/NFC en tu mostrador. Son reseñas reales y sin premios, como exige Google, y respondemos tus reseñas por ti. Las tarjetas físicas no están incluidas: puedes comprarlas por tu cuenta o te las preparamos nosotros con un costo adicional.',
  },
  publicidad: {
    pregunta: '¿La publicidad en Google está incluida?',
    respuesta: 'La gestión de Google Ads con medición de conversiones es opcional y se cotiza aparte. La pauta, lo que se invierte en los anuncios, la pagas directo a Google.',
  },
  funciona: {
    pregunta: '¿Cómo sé si está funcionando?',
    respuesta: 'Google Analytics mide cada contacto por WhatsApp y Search Console muestra cómo te buscan en Google. Cada mes recibes un reporte con datos reales.',
  },
} satisfies Record<string, PreguntaFrecuente>;

const asistente = moduloPorId('asistente');
const web = moduloPorId('web');
const google = moduloPorId('google');

const bajadaAsistente = 'Tu asistente de reservas atiende en tu mismo número de WhatsApp, cotiza con tus tarifas reales y deja cada solicitud registrada con aviso a recepción.';
const bajadaWeb = 'Rápida y pensada para el celular, con habitaciones, tarifas, ubicación y reserva directa, y conectada a tu asistente de reservas.';
const bajadaGoogle = 'Que tu hotel aparezca bien en Google Maps y en las búsquedas, con reseñas reales y la medición de cada contacto.';

export const paginasServicio: PaginaServicio[] = [
  // ------------------------------------------------------------------ Asistente de reservas
  {
    slug: 'asistente-whatsapp',
    ruta: '/hoteles/asistente-whatsapp',
    modulo: 'asistente',
    menu: 'Asistente de reservas',
    etiqueta: textos.badge,
    titulo: asistente.nombre,
    bajada: bajadaAsistente,
    seo: {
      titulo: 'Asistente de reservas por WhatsApp para hoteles | SynaptekAI',
      // Más corta que la bajada visible: las descripciones van de 110 a 155 caracteres.
      descripcion: `Asistente de reservas en el mismo WhatsApp de tu hotel: cotiza con tus tarifas reales y avisa a recepción. Instalación desde ${soles(h.asistenteReservas.instalacion)} · ${porMes(h.asistenteReservas.mensual)}.`,
    },
    origen: 'modulo-asistente',
    mensajeWhatsApp: textos.hotelWaMsg,
    incluye: [{ vinetas: asistente.vinetas }],
    planes: [plan('asistente-reservas'), plan('reservas-directas')],
    notasPrecio: [planesHotel.notaSistema],
    enUso: ['due-hotel'],
    faqs: [q.reemplaza, q.mismoNumero, q.sistemaReservas, q.inventar, q.plataformas],
    ofertas: [
      ...ofertasDe(plan('asistente-reservas'), bajadaAsistente),
      ...ofertasDe(plan('reservas-directas'), plan('reservas-directas').vinetas.join(' ')),
    ],
  },

  // ------------------------------------------------------------------ Página web del hotel
  {
    slug: 'pagina-web',
    ruta: '/hoteles/pagina-web',
    modulo: 'web',
    menu: web.nombre,
    etiqueta: textos.badge,
    titulo: web.nombre,
    bajada: bajadaWeb,
    seo: {
      titulo: 'Página web para hoteles y hospedajes | SynaptekAI',
      descripcion: `Página web para hoteles, rápida y pensada para el celular: habitaciones, tarifas, ubicación y reserva directa. ${rangoSoles(h.webHotel.min, h.webHotel.max)}, pago único.`,
    },
    origen: 'modulo-web',
    mensajeWhatsApp: 'Hola, quiero cotizar la página web de mi hotel',
    incluye: [{ vinetas: web.vinetas }],
    planes: [plan('web-hotel')],
    notasPrecio: [planesHotel.notaSistema],
    enUso: ['due-hotel'],
    faqs: [previas.dominio, previas.googleWeb, q.remoto],
    ofertas: ofertasDe(plan('web-hotel'), bajadaWeb),
  },

  // ------------------------------------------------------------------ Google para hoteles
  {
    slug: 'google',
    ruta: '/hoteles/google',
    modulo: 'google',
    menu: 'Google',
    etiqueta: textos.badge,
    titulo: google.nombre,
    bajada: bajadaGoogle,
    seo: {
      titulo: 'Google para hoteles: Maps, búsquedas y anuncios | SynaptekAI',
      descripcion: `${bajadaGoogle} Instalación desde ${soles(h.googleHotel.instalacion)} · ${porMes(h.googleHotel.mensual)}.`,
    },
    origen: 'modulo-google',
    mensajeWhatsApp: 'Hola, quiero que mi hotel se vea mejor en Google',
    incluye: [{ vinetas: google.vinetas }],
    planes: [plan('google-hotel')],
    notasPrecio: [planesHotel.notaSistema],
    enUso: ['due-hotel'],
    faqs: [previas.resenas, previas.publicidad, previas.funciona, q.remoto],
    ofertas: ofertasDe(plan('google-hotel'), bajadaGoogle),
  },
];

export function paginaServicio(slug: PaginaServicioSlug): PaginaServicio {
  const pagina = paginasServicio.find((x) => x.slug === slug);
  if (!pagina) throw new Error(`No existe la página "${slug}"`);
  return pagina;
}

/** Página de cada módulo (la usan "El sistema" de la portada y los planes). */
export const paginaDeModulo: Record<ModuloId, string> = {
  asistente: '/hoteles/asistente-whatsapp',
  web: '/hoteles/pagina-web',
  google: '/hoteles/google',
};
