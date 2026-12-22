// Banderas del sitio: lo que depende de que algo exista de verdad.
//
// Con false o null, lo que depende de cada bandera NO se dibuja en ninguna parte (portada,
// páginas, versiones Markdown, llms.txt ni datos estructurados). Revisar este archivo
// antes de cada paso a producción.

/** El asistente de hotel pide la reseña de Google al terminar la estadía (ya funciona en producción). */
export const RESENA_GOOGLE_EN_PRODUCCION = false as boolean;

/** El asistente de hotel registra "¿cómo nos conociste?" (ya funciona en producción). */
export const COMO_NOS_CONOCISTE_EN_PRODUCCION = false as boolean;

/**
 * Número de demostración por WhatsApp. Con un número, el primer botón del hero pasa a ser
 * "Pruébalo tú mismo por WhatsApp". Formato wa.me: código de país y número, sin signos.
 */
export const DEMO_WHATSAPP = null as { numero: string; mensaje: string } | null;

export interface Metrica {
  /** La cifra, tal cual se publica ("3 de cada 4", "120"). */
  valor: string;
  texto: string;
}

/**
 * Cifras del caso Due Hotel. Se suman al resultado del caso.
 * Cualquier cifra necesita el visto bueno del cliente antes de llegar a producción.
 */
export const METRICAS_DUE_HOTEL = null as Metrica[] | null;
