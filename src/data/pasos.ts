// "Cómo funciona" (para hoteles): los 4 pasos, con su duración.

export interface Paso {
  numero: string;
  duracion: string;
  titulo: string;
  texto: string;
}

/** La semana de prueba. Se dice igual aquí y en las preguntas frecuentes de Asistentes. */
export const semanaDePrueba = 'La primera semana es de prueba, sin costo: si no te sirve, no seguimos.';

export const pasos: Paso[] = [
  {
    numero: '01',
    duracion: 'Día 1',
    titulo: 'Conocemos tu hotel',
    texto: 'Habitaciones, tarifas, políticas y las preguntas que más recibe tu recepción.',
  },
  {
    numero: '02',
    duracion: 'Días 2-3',
    titulo: 'Construimos tu asistente',
    texto: 'Lo armamos con esa información y lo probamos con conversaciones reales antes de conectarlo.',
  },
  {
    numero: '03',
    duracion: 'Días 4-5',
    titulo: 'Lo conectamos',
    texto: 'A tu mismo WhatsApp, a tu hoja de reservas y al aviso de recepción.',
  },
  {
    numero: '04',
    duracion: 'Desde el día 6',
    titulo: 'Lo afinamos contigo',
    texto: `Durante el primer mes revisamos contigo sus conversaciones reales y ajustamos respuestas y reglas cada semana. ${semanaDePrueba}`,
  },
];
