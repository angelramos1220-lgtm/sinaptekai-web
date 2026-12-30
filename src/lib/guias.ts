// Acceso a las guías (src/content/guias). Las páginas las piden aquí, ya ordenadas.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Guia = CollectionEntry<'guias'>;

export const obtenerGuias = async (): Promise<Guia[]> => (await getCollection('guias')).sort((a, b) => a.data.orden - b.data.orden);

export const rutaGuia = (guia: Guia): string => `/guias/${guia.id}`;

/** AAAA-MM-DD (datos estructurados, sitemap y <time>). */
export const fechaIso = (fecha: Date): string => fecha.toISOString().slice(0, 10);

/** "29 de diciembre de 2026". En UTC: la fecha del archivo no lleva hora. */
export const fechaLarga = (fecha: Date): string =>
  fecha.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
