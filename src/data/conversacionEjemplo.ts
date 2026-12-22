// Conversación de ejemplo de /hoteles/asistente-whatsapp (decisión 6 del plan, 13/12/2026).
//
// Reglas:
//   · El hotel es FICTICIO ("Hotel Ejemplo") y la página lo marca como "Ejemplo".
//   · Nunca se usan conversaciones ni datos reales de Due Hotel. Los montos de este archivo
//     son inventados y no coinciden con las tarifas de Due Hotel: si se cambian, revisar
//     que sigan sin coincidir.
//   · La conversación termina con el asistente registrando la solicitud y diciendo que
//     recepción confirma la disponibilidad. El asistente nunca confirma ni cobra.

import { soles } from '../lib/formato';

/** Montos ficticios del ejemplo. */
const tarifaNoche = 165;
const noches = 2;
const total = tarifaNoche * noches;

export interface MensajeEjemplo {
  de: 'huesped' | 'asistente';
  texto: string;
  hora: string;
}

export const conversacionEjemplo = {
  etiqueta: 'Ejemplo',
  titulo: 'Así se ve una conversación',
  hotel: 'Hotel Ejemplo',
  estado: 'Asistente de reservas',
  aviso: 'Hotel Ejemplo es un hotel ficticio. Los montos son solo para ilustrar.',
  /** Solo para lectores de pantalla: quién escribe cada mensaje. */
  quien: { huesped: 'Huésped', asistente: 'Asistente' },
  mensajes: [
    { de: 'huesped', hora: '22:47', texto: 'Hola, ¿tienen habitación doble para este viernes y sábado? Somos dos.' },
    {
      de: 'asistente',
      hora: '22:47',
      texto: `¡Hola! Gracias por escribir a Hotel Ejemplo. La habitación doble cuesta ${soles(tarifaNoche)} por noche, con desayuno: ${noches} noches, del viernes al domingo, son ${soles(total)}. El ingreso es desde las 2:00 p. m. ¿Te ayudo a dejar la solicitud?`,
    },
    { de: 'huesped', hora: '22:48', texto: 'Sí, por favor.' },
    { de: 'asistente', hora: '22:48', texto: 'Perfecto. Envíame en un solo mensaje tu nombre completo, un celular de contacto y si necesitas boleta o factura.' },
    { de: 'huesped', hora: '22:49', texto: 'Ana Torres, este mismo número, con boleta.' },
    {
      de: 'asistente',
      hora: '22:49',
      texto: `Listo, Ana. Dejé registrada tu solicitud: habitación doble, ${noches} noches, del viernes al domingo, ${soles(total)}, con boleta. Recepción confirma la disponibilidad y te escribe por aquí para completar la reserva.`,
    },
  ] as MensajeEjemplo[],
};
