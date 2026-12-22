// La oferta para hoteles y hospedajes: problema, sistema (3 módulos), "con y sin",
// planes y preguntas frecuentes. Lo usan la portada, las páginas /hoteles/…, /precios,
// las versiones Markdown, llms.txt y los datos estructurados.
//
// Reglas (ver CLAUDE.md):
//   · El asistente del producto se llama "tu asistente de reservas". "Sofía" solo aparece
//     en el caso Due Hotel (src/data/casos.ts).
//   · El asistente no confirma reservas ni cobra: eso lo hace recepción.
//   · Sin cifras, porcentajes ni tiempos concretos. Sin comparar con Booking ni Airbnb.
//   · Las viñetas que dependen de una función que todavía no está en producción salen de
//     src/data/banderas.ts: con la bandera en false no aparecen en ninguna parte.
// Todo texto de este archivo está en docs/textos-nuevos.md, con su fuente.

import { precios } from './precios';
import { RESENA_GOOGLE_EN_PRODUCCION, COMO_NOS_CONOCISTE_EN_PRODUCCION } from './banderas';
import { soles, porMes, rangoSoles, rangoCorto } from '../lib/formato';
import type { PreguntaFrecuente } from './paginasServicio';

// ---------------------------------------------------------------- El problema

export const problema = {
  etiqueta: 'El problema',
  titulo: 'Lo que le pasa a casi todo hotel con WhatsApp',
  tarjetas: [
    {
      titulo: 'Las consultas llegan cuando recepción está ocupada.',
      texto: 'Check-ins, llamadas, huéspedes en el mostrador. Y muchas consultas llegan de tarde y de noche.',
    },
    {
      titulo: 'Las mismas preguntas, todos los días.',
      texto: 'Precio, desayuno, hora de ingreso, cochera, mascotas, factura. Tu equipo escribe lo mismo una y otra vez.',
    },
    {
      titulo: 'Reservas a medias.',
      texto: 'Los datos llegan sueltos, sin fechas o sin celular, y la solicitud se enfría o se pierde.',
    },
    {
      titulo: 'Más reservas por plataformas que por ti.',
      texto: 'Cada reserva por plataforma paga comisión. Tu WhatsApp y tu web deberían ser tu canal más rentable.',
    },
  ],
} as const;

// ---------------------------------------------------------------- El sistema: 3 módulos

/** Viñetas del módulo 1. Con nombre, porque los planes eligen cuáles llevan. */
const asistente = {
  responde: 'Responde a cualquier hora con la información de tu hotel: habitaciones, tarifas vigentes, horarios de ingreso y salida, garantía, servicios y ubicación.',
  cotiza: 'Cotiza con tus tarifas reales: el precio lo calcula el sistema, no lo inventa la IA.',
  registra: 'Pide los datos de la reserva en un solo mensaje y deja la solicitud completa registrada en tu hoja de reservas, con aviso inmediato a recepción.',
  motor: 'Si prefieres, lleva al huésped a tu motor de reservas para que reserve solo.',
  recepcion: 'La confirmación y el cobro siguen en manos de tu recepción: el asistente no comparte datos de pago hasta que recepción confirma la disponibilidad.',
  control: 'Tu equipo toma el control cuando quiere: si recepción escribe, el asistente se pausa.',
  frecuentes: 'Reconoce a tus clientes frecuentes y avisa a recepción para que los atienda personalmente.',
  varias: 'Atiende varias conversaciones a la vez, entiende audios y registra si el huésped quiere boleta o factura.',
  limites: 'Responde solo lo que tu hotel ofrece: lo que no sabe, lo consulta con recepción en vez de inventar.',
};

/** Viñetas que solo existen si su función ya está en producción (src/data/banderas.ts). */
const vinetasConBandera: string[] = [
  ...(RESENA_GOOGLE_EN_PRODUCCION ? ['Al terminar la estadía, le pide al huésped su reseña en Google.'] : []),
  ...(COMO_NOS_CONOCISTE_EN_PRODUCCION ? ['Registra cómo te conoció cada huésped.'] : []),
];

const reporteMensual = 'Reporte mensual con datos reales.';

/** Las 5 viñetas cortas de la tarjeta "Asistente de reservas" (revisión de la Fase 1). */
const vinetasPlanAsistente = [
  'Responde a cualquier hora con la información de tu hotel.',
  'Cotiza con tus tarifas reales.',
  'Registra cada solicitud completa y avisa a recepción.',
  'Tu equipo toma el control cuando quiere.',
  'Entiende audios y atiende varias conversaciones a la vez.',
];

export type ModuloId = 'asistente' | 'web' | 'google';

export interface Modulo {
  id: ModuloId;
  numero: string;
  nombre: string;
  /** Línea corta bajo el nombre. Vacía no se muestra. */
  detalle: string;
  vinetas: string[];
}

export const sistema = {
  etiqueta: 'El sistema',
  titulo: 'Un solo sistema para recibir reservas directas',
  bajada: 'Tres piezas que trabajan juntas. Puedes empezar por una.',
  modulos: [
    {
      id: 'asistente',
      numero: '1',
      nombre: 'Asistente de reservas por WhatsApp',
      detalle: 'En tu mismo número',
      vinetas: [
        asistente.responde,
        asistente.cotiza,
        asistente.registra,
        asistente.motor,
        asistente.recepcion,
        asistente.control,
        asistente.frecuentes,
        asistente.varias,
        asistente.limites,
        ...vinetasConBandera,
      ],
    },
    {
      id: 'web',
      numero: '2',
      nombre: 'Página web del hotel',
      detalle: '',
      vinetas: [
        'Rápida y pensada para el celular, con habitaciones, tarifas, ubicación y reserva directa.',
        'Conectada al asistente: el huésped pasa de la web al WhatsApp con el mensaje listo, y medimos de dónde llega cada contacto.',
        'Preparada para Google y para asistentes de IA.',
        'Dominio y hosting a nombre de tu hotel.',
      ],
    },
    {
      id: 'google',
      numero: '3',
      nombre: 'Google: Maps, búsquedas y anuncios',
      detalle: '',
      vinetas: [
        'Perfil de Empresa ordenado: fotos, servicios, horarios y reseñas reales.',
        'Google Analytics y Search Console para saber cómo te encuentran.',
        'Campañas de búsqueda con medición de conversiones (opcional).',
        reporteMensual,
      ],
    },
  ] as Modulo[],
};

export function moduloPorId(id: ModuloId): Modulo {
  return sistema.modulos.find((m) => m.id === id)!;
}

// ---------------------------------------------------------------- Con y sin

export const conSin = {
  etiqueta: 'Con y sin',
  titulo: 'Lo que cambia en la atención de tu hotel',
  columnas: ['Sin sistema', 'Con SynaptekAI'] as const,
  filas: [
    ['Consultas que esperan respuesta', 'Respuesta automática a cualquier hora'],
    ['Recepción escribe lo mismo todo el día', 'Recepción se dedica a confirmar y atender'],
    ['Datos de reserva incompletos', 'Solicitudes completas registradas y avisadas'],
    ['Dependes de las plataformas', 'Más reservas por tu WhatsApp y tu web, sin comisión por reserva'],
    ['No sabes de dónde llega cada huésped', 'Reporte mensual con datos reales'],
  ] as [string, string][],
};

// ---------------------------------------------------------------- Planes (PRECIOS_HOTEL)

export type PlanHotelId = 'asistente-reservas' | 'reservas-directas' | 'web-hotel' | 'google-hotel';

export interface PlanHotel {
  id: PlanHotelId;
  nombre: string;
  /** Línea grande de precio: "Desde S/800" o "S/900 – S/1,500". */
  monto: string;
  /** Segunda línea: "Instalación · S/100/mes". */
  nota: string;
  vinetas: string[];
  /** Nota propia del plan, bajo las viñetas. Vacía no se muestra. */
  notaPlan: string;
  destacado: boolean;
  insignia?: string;
  /** Valor del parámetro "origen" del evento contacto_whatsapp. */
  origen: string;
  /** Para los datos estructurados: monto mínimo de instalación (o del pago único) y cuota mensual. */
  ofertas: { concepto: string; precio: number; unidad: string }[];
}

const h = precios.hotel;
const notaWeb = 'El hosting y el dominio se pagan directo al proveedor, a nombre de tu hotel.';
const notaGoogle = 'Las tarjetas QR/NFC y la gestión de Google Ads se cotizan aparte. La pauta la pagas directo a Google.';

export const planesHotel = {
  etiqueta: 'Planes',
  titulo: 'Planes para hoteles',
  /** Nota bajo los 4 planes. */
  notaSistema: 'Si tomas el sistema completo (asistente + web + Google), coordinamos un precio personalizado.',
  notaWeb,
  notaGoogle,
  boton: 'Quiero este plan',
  planes: [
    {
      id: 'asistente-reservas',
      nombre: 'Asistente de reservas',
      monto: `Desde ${soles(h.asistenteReservas.instalacion)}`,
      nota: `Instalación · ${porMes(h.asistenteReservas.mensual)}`,
      // Versión corta del módulo 1 (revisión de la Fase 1, 13/12/2026): el detalle completo
      // está en "El sistema" y en /hoteles/asistente-whatsapp.
      vinetas: vinetasPlanAsistente,
      notaPlan: '',
      destacado: false,
      origen: 'plan-asistente',
      ofertas: [
        { concepto: 'instalación', precio: h.asistenteReservas.instalacion, unidad: 'instalación, desde' },
        { concepto: 'cuota mensual', precio: h.asistenteReservas.mensual, unidad: 'al mes' },
      ],
    },
    {
      id: 'reservas-directas',
      nombre: 'Reservas Directas',
      monto: `Desde ${soles(h.reservasDirectas.instalacion)}`,
      nota: `Instalación · ${porMes(h.reservasDirectas.mensual)}`,
      vinetas: ['Todo lo del Asistente de reservas.', asistente.frecuentes, reporteMensual, ...vinetasConBandera],
      notaPlan: '',
      destacado: true,
      insignia: 'Recomendado',
      origen: 'plan-reservas-directas',
      ofertas: [
        { concepto: 'instalación', precio: h.reservasDirectas.instalacion, unidad: 'instalación, desde' },
        { concepto: 'cuota mensual', precio: h.reservasDirectas.mensual, unidad: 'al mes' },
      ],
    },
    {
      id: 'web-hotel',
      nombre: 'Web del hotel',
      monto: rangoSoles(h.webHotel.min, h.webHotel.max),
      nota: `Pago único · Mantenimiento opcional: ${rangoCorto(h.webHotel.mantenimiento.min, h.webHotel.mantenimiento.max)}/mes`,
      vinetas: moduloVinetas('web'),
      notaPlan: notaWeb,
      destacado: false,
      origen: 'plan-web',
      ofertas: [{ concepto: 'pago único', precio: h.webHotel.min, unidad: 'pago único, desde' }],
    },
    {
      id: 'google-hotel',
      nombre: 'Google para hoteles',
      monto: `Desde ${soles(h.googleHotel.instalacion)}`,
      nota: `Instalación · ${porMes(h.googleHotel.mensual)}`,
      vinetas: moduloVinetas('google'),
      notaPlan: notaGoogle,
      destacado: false,
      origen: 'plan-google',
      ofertas: [
        { concepto: 'instalación', precio: h.googleHotel.instalacion, unidad: 'instalación, desde' },
        { concepto: 'cuota mensual', precio: h.googleHotel.mensual, unidad: 'al mes' },
      ],
    },
  ] as PlanHotel[],
};

function moduloVinetas(id: ModuloId): string[] {
  return sistema.modulos.find((m) => m.id === id)!.vinetas;
}

/** Mensaje de WhatsApp del botón de cada plan. */
export function mensajePlanHotel(plan: PlanHotel): string {
  return `Hola, quiero el plan "${plan.nombre}" para mi hotel`;
}

// ---------------------------------------------------------------- Preguntas frecuentes

export const preguntasHotel = {
  reemplaza: {
    pregunta: '¿Reemplaza a mi recepcionista?',
    respuesta: 'No. Atiende lo repetitivo y deja lista cada solicitud. La confirmación, el cobro y los casos especiales siguen con tu equipo, que toma el control cuando quiere.',
  },
  sistemaReservas: {
    pregunta: '¿Funciona con mi sistema de reservas?',
    respuesta: 'Sí, convive con él y no lo reemplaza. El asistente puede llevar al huésped a tu motor de reservas, y la disponibilidad la confirma tu recepción.',
  },
  mismoNumero: {
    pregunta: '¿Usa mi mismo número de WhatsApp?',
    respuesta: 'Sí, funciona en el número que tus huéspedes ya conocen.',
  },
  inventar: {
    pregunta: '¿Puede inventar precios o prometer algo que no tenemos?',
    respuesta: 'Responde solo con la información de tu hotel. Los precios los calcula el sistema con tus tarifas, y lo que no sabe lo consulta con recepción.',
  },
  plataformas: {
    pregunta: '¿Qué pasa con los huéspedes que reservaron por Booking o Airbnb?',
    respuesta: 'Los reconoce y deriva a recepción los cambios de esas reservas.',
  },
  comision: {
    pregunta: '¿Cobran comisión por reserva?',
    respuesta: 'No. Pagas una instalación y una cuota mensual fija.',
  },
  tiempo: {
    pregunta: '¿Cuánto tarda en estar listo?',
    respuesta: 'Una semana para tenerlo funcionando, y el primer mes lo afinamos contigo. La primera semana es de prueba, sin costo.',
  },
  remoto: {
    pregunta: '¿Trabajan fuera de Arequipa?',
    respuesta: 'Sí. La implementación es 100% remota, para negocios en todo el Perú. Due Hotel y Aquamatic, por ejemplo, están en Trujillo.',
  },
} satisfies Record<string, PreguntaFrecuente>;

/** Las 8 de la portada, en orden. */
export const faqPortada: PreguntaFrecuente[] = Object.values(preguntasHotel);

export const textosFaq = {
  otraPregunta: '¿Tienes otra pregunta?',
};
