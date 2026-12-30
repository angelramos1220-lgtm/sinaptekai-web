// Casos de éxito. El orden es el orden en pantalla.
//
// Fundación Juventud que Transforma: Sandra, su representante legal, autorizó el 29/12/2026
// mostrar el sitio como ejemplo (nombre y enlace). Sin captura ni fotos (en su sitio hay niños
// y las autorizaciones de imagen están pendientes), sin decir que paga ni cuánto, y sin cifras
// de impacto de la fundación.
//
// IMPORTANTE: los textos de Due Hotel y Aquamatic están aprobados por
// el cliente, solo para este sitio web. Se copian EXACTOS: no se resumen, no se
// reescriben y no se usan en piezas para redes sociales.
// Due Hotel: la solución y la línea "Cliente desde agosto de 2026…" son las del
// reposicionamiento para hoteles (diciembre de 2026), aprobadas por el cliente.
// Sus cifras viven en src/data/banderas.ts (METRICAS_DUE_HOTEL): cualquier cifra nueva
// necesita el visto bueno del cliente antes de llegar a producción.

import { METRICAS_DUE_HOTEL, type Metrica } from './banderas';

export type CasoId = 'due-hotel' | 'aquamatic' | 'fundacion';

/** En /casos los casos van en dos grupos: primero hoteles, después otros negocios y organizaciones. */
export type GrupoCaso = 'hoteles' | 'otros';

export interface Caso {
  /** También es el ancla de la tarjeta (#due-hotel, #aquamatic, #fundacion). */
  id: CasoId;
  grupo: GrupoCaso;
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
  /** Opcional: enlace al sitio del caso (se abre en otra pestaña). Sin él no se muestra nada. */
  enlace?: { texto: string; url: string };
}

export const casos: Caso[] = [
  {
    id: 'due-hotel',
    grupo: 'hoteles',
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
    grupo: 'otros',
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
    id: 'fundacion',
    grupo: 'otros',
    nombre: 'Fundación Juventud que Transforma',
    chips: ['Página web', 'Fundación sin ánimo de lucro', 'Chigorodó, Colombia'],
    problema: 'Necesitaba un lugar propio en internet para presentar sus proyectos, su equipo y las formas de apoyarla.',
    solucion: 'Diseñamos y construimos su página web a medida, con los colores de la fundación, pensada para el celular, con contacto directo por WhatsApp y medición con Google Analytics. El dominio está a nombre de la fundación.',
    resultado: 'En línea desde octubre de 2026.',
    metricas: null,
    cierre: '',
    imagen: '',
    enlace: { texto: 'Ver fundajutrans.org →', url: 'https://fundajutrans.org' },
  },
];

export function casoPorId(id: CasoId): Caso {
  return casos.find((c) => c.id === id)!;
}

/** Grupos de /casos, en orden: primero hoteles, después otros negocios. */
export const gruposCasos: { id: GrupoCaso; titulo: string }[] = [
  { id: 'hoteles', titulo: 'Hoteles' },
  { id: 'otros', titulo: 'Otros negocios y organizaciones' },
];
