// Base de conocimiento del chat del sitio.
//
// NO cambiar los "id": viajan al webhook del chat en el campo servicioElegido, y el
// workflow de n8n solo conoce estos valores: asistentes, web, visibilidad, socio,
// automatizacion (redes, videos e inventario dejaron de enviarse en diciembre de 2026,
// cuando los complementarios salieron del sitio). Un id nuevo hay que avisarlo antes.
//
// La lista empieza por hoteles. "Otro tipo de negocio" abre la segunda lista. Un mismo
// id puede estar en las dos (web y visibilidad): la "clave" distingue cada opción en la
// página, y el webhook distingue el caso por el texto de los mensajes y por paginaOrigen.

import { precios } from './precios';
import { servicioPorId } from './servicios';
import { paginaServicio } from './paginasServicio';
import { soles, porMes, rangoSoles } from '../lib/formato';

export type IdChat = 'asistentes' | 'web' | 'visibilidad' | 'socio' | 'automatizacion';

export interface ServicioChat {
  /** Única en la lista: identifica el botón en la página. No viaja al webhook. */
  clave: string;
  /** Lo que viaja al webhook en servicioElegido. */
  id: IdChat;
  grupo: 'hoteles' | 'otros';
  nombre: string;
  desc: string;
  precio: string;
  /** Palabras clave para el texto libre. Gana la más larga que coincida. */
  kws: string[];
}

const desde = (pr: { instalacion: number; mensual: number }) =>
  `Desde ${soles(pr.instalacion)} instalación + ${porMes(pr.mensual)}`;
const h = precios.hotel;

export const serviciosChat: ServicioChat[] = [
  // ---------------------------------------------------------------- Para hoteles
  {
    clave: 'hotel-asistente',
    id: 'asistentes',
    grupo: 'hoteles',
    nombre: 'Asistente de reservas',
    desc: paginaServicio('asistente-whatsapp').bajada,
    precio: desde(h.asistenteReservas),
    kws: ['hotel', 'hospedaje', 'reserva', 'reservas', 'huésped', 'huesped', 'habitacion', 'habitación', 'recepcion', 'recepción', 'asistente', 'chatbot', 'bot', 'whatsapp'],
  },
  {
    clave: 'hotel-web',
    id: 'web',
    grupo: 'hoteles',
    nombre: 'Página web del hotel',
    desc: paginaServicio('pagina-web').bajada,
    precio: `${rangoSoles(h.webHotel.min, h.webHotel.max)}, pago único`,
    kws: ['web del hotel', 'web de mi hotel', 'pagina web', 'página web', 'web'],
  },
  {
    clave: 'hotel-google',
    id: 'visibilidad',
    grupo: 'hoteles',
    nombre: 'Google para hoteles',
    desc: paginaServicio('google').bajada,
    precio: desde(h.googleHotel),
    kws: ['google', 'maps', 'reseña', 'resena', 'reseñas', 'buscador', 'anuncios', 'ads', 'seo'],
  },
  // ---------------------------------------------------------------- Otro tipo de negocio
  {
    clave: 'otros-web',
    id: 'web',
    grupo: 'otros',
    nombre: servicioPorId('web').titulo,
    desc: servicioPorId('web').descripcion,
    precio: `Landing page desde ${soles(precios.web.landing.min)}, pago único`,
    kws: ['landing', 'tienda online', 'tienda virtual', 'sitio web', 'catalogo', 'catálogo'],
  },
  {
    clave: 'otros-visibilidad',
    id: 'visibilidad',
    grupo: 'otros',
    nombre: servicioPorId('visibilidad').titulo,
    desc: servicioPorId('visibilidad').descripcion,
    precio: desde(precios.masServicios.visibilidad),
    kws: ['visibilidad', 'chatgpt', 'gemini'],
  },
  {
    clave: 'otros-socio',
    id: 'socio',
    grupo: 'otros',
    nombre: servicioPorId('socio').titulo,
    desc: servicioPorId('socio').descripcion,
    precio: `Desde ${porMes(precios.masServicios.socioTecnologico.mensual)}. Rescate y migración de web y dominio: desde ${soles(precios.masServicios.socioTecnologico.rescateMigracion)}, pago único`,
    kws: ['socio', 'dominio', 'hosting', 'migra', 'rescat', 'proveedor', 'soporte', 'mantenimiento'],
  },
  {
    clave: 'otros-automatizacion',
    id: 'automatizacion',
    grupo: 'otros',
    nombre: servicioPorId('automatizacion').titulo,
    desc: 'Asistente virtual por WhatsApp y automatización: conectamos tus herramientas para que las tareas repetitivas —reportes, seguimientos, alertas— corran solas.',
    precio: `Asistente virtual: desde ${soles(precios.paquetes.asistenteVirtual.instalacion)} + ${porMes(precios.paquetes.asistenteVirtual.mensual)} · Automatización: según el proceso`,
    kws: ['automatiz', 'proceso', 'flujo', 'n8n', 'integra', 'citas', 'agenda', 'calendar', 'asistente virtual'],
  },
];

// Textos fijos del chat.
export const textosChat = {
  titulo: 'SynaptekAI',
  subtitulo: 'Reservas directas para hoteles',
  burbujaSaludo: '¿Tienes una duda? Pregúntame.',
  saludo: '¡Hola! Soy el asistente de SynaptekAI.<br>¿Qué te gustaría mejorar en tu hotel?',
  /** Botón que abre la segunda lista. No elige servicio. */
  otroNegocio: 'Otro tipo de negocio',
  preguntaOtros: '¿Qué servicio te interesa para tu negocio?',
  volverHoteles: '← Para hoteles',
  sinCoincidencia: 'Entiendo. Déjame conectarte con una persona. ¿Te escribimos por WhatsApp?',
  botonWhatsApp: 'Hablar por WhatsApp',
  botonCalendly: 'Agendar demo gratis',
  placeholder: 'Escribe tu consulta...',
  etiquetaCampo: 'Escribe tu mensaje',
  abrir: 'Abrir chat de SynaptekAI',
  cerrar: 'Cerrar chat',
  enviar: 'Enviar mensaje',
  escribirWhatsApp: 'Escribir por WhatsApp',
  conversacion: 'Conversación',
  /** Mensaje del botón de WhatsApp de la cabecera del chat. */
  mensajeCabecera: 'Hola, quiero saber más sobre los servicios de SynaptekAI',
  /** Prefijo del mensaje al pedir un servicio: "Hola, me interesa el servicio de {nombre}". */
  mensajeServicio: 'Hola, me interesa el servicio de ',
  mensajeSinCoincidencia: 'Hola, tengo una consulta para SynaptekAI',
  /** Vacío: sin cuenta de Calendly todavía. Con un enlace real, el botón aparece solo. */
  calendlyUrl: '',
} as const;
