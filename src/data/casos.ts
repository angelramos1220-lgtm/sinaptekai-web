// Casos de éxito. El orden es el orden en pantalla.
//
// IMPORTANTE: los textos de Due Hotel, Aquamatic y Oral Dent están aprobados por
// el cliente, solo para este sitio web. Se copian EXACTOS: no se resumen, no se
// reescriben y no se usan en piezas para redes sociales.
// Due Hotel: la solución y la línea "Cliente desde agosto de 2026…" son las del
// reposicionamiento para hoteles (diciembre de 2026), aprobadas por el cliente.
// Sus cifras viven en src/data/banderas.ts (METRICAS_DUE_HOTEL): cualquier cifra nueva
// necesita el visto bueno del cliente antes de llegar a producción.

import { METRICAS_DUE_HOTEL, type Metrica } from './banderas';

export type CasoId = 'due-hotel' | 'aquamatic' | 'oral-dent';

export interface Caso {
  /** También es el ancla de la tarjeta (#due-hotel, #aquamatic, #oral-dent). */
  id: CasoId;
  nombre: string;
  /** Chips de arriba de la tarjeta. */
  chips: [string, string, string];
  problema: string;
  solucion: string;
  /** Opcional: vacío no se muestra. */
  resultado: string;
  /** Cifras que se suman al resultado. null o vacío: no se muestran. */
  metricas: Metrica[] | null;
  /** Línea que cierra el resultado. Vacía no se muestra. */
  cierre: string;
  /** Opcional: ruta a una captura real (nunca base64). Vacío no se muestra. */
  imagen: string;
}

export const casos: Caso[] = [
  {
    id: 'due-hotel',
    nombre: 'Due Hotel',
    chips: ['Hotel corporativo', 'Trujillo', 'Asistente + web + Google'],
    problema: 'Toda la atención del hotel pasaba por un solo WhatsApp. Recepción respondía las mismas preguntas una y otra vez, y en horas punta algunas consultas tardaban en ser atendidas.',
    solucion: 'Sofía, su asistente de reservas en el mismo WhatsApp del hotel, informa, cotiza y deja cada solicitud registrada con aviso a recepción. Después llegaron su web nueva, conectada con Sofía, y su presencia en Google: Perfil de Empresa, Analytics y campañas de búsqueda.',
    resultado: 'En producción desde agosto de 2026, atendiendo varias conversaciones a la vez. Construida, probada y lanzada en 4 días, 100% a distancia, de Arequipa a Trujillo.',
    metricas: METRICAS_DUE_HOTEL,
    cierre: 'Cliente desde agosto de 2026: hoy también llevamos su web y su presencia en Google.',
    imagen: '',
  },
  {
    id: 'aquamatic',
    nombre: 'Aquamatic Lavandería',
    chips: ['Web a medida + Google', 'Lavandería', 'Trujillo'],
    problema: 'Su web estaba en el servidor de un proveedor anterior, sin acceso propio al dominio y con información desactualizada. Su Perfil de Google tenía 3.9★ con solo 7 reseñas.',
    solucion: 'Pasamos el dominio a nombre del negocio, migramos el hosting y construimos una web nueva a medida, preparada para Google y para asistentes de IA. Incluye precios, calculadora por kilos, preguntas frecuentes y WhatsApp directo por servicio. Además ordenamos su Perfil de Google, pusimos en marcha la estrategia de reseñas con tarjetas QR/NFC en el mostrador y medimos cada contacto con Google Analytics.',
    metricas: null,
    cierre: '',
    resultado: 'Web con puntaje de 99–100 en Lighthouse, la prueba de calidad de Google. Su Perfil de Google pasó de 3.9★ (7 reseñas) a 4.4★ (14 reseñas) en dos semanas.',
    imagen: '',
  },
  {
    id: 'oral-dent',
    nombre: 'Oral Dent',
    chips: ['Asistente de WhatsApp', 'Clínica dental', 'Arequipa'],
    problema: 'Necesitaba responder consultas y agendar citas fuera del horario de atención, sin contratar más personal.',
    solucion: 'Asistente virtual por WhatsApp que agenda y confirma citas directamente en Google Calendar, envía recordatorios automáticos al paciente 24 h y 1 h antes, avisa a la doctora de cada cita nueva y responde preguntas frecuentes las 24 horas.',
    resultado: '',
    metricas: null,
    cierre: '',
    imagen: '',
  },
];

export function casoPorId(id: CasoId): Caso {
  return casos.find((c) => c.id === id)!;
}
