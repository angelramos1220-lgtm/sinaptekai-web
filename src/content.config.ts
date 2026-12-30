// Colección "guias": una guía por archivo Markdown en src/content/guias/.
// El nombre del archivo es la URL (/guias/<archivo>). Para agregar una guía basta con un archivo
// nuevo: la página, su .md, el índice, el sitemap, llms.txt y los enlaces salen solos.
// (Lo único a mano: su "origen" en la lista ORIGENES y su nombre en GUIAS, en scripts/verificar.js.)

import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const guias = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guias' }),
  schema: z.object({
    /** H1 de la página. */
    titulo: z.string(),
    /** Nombre corto para las migas. */
    corto: z.string(),
    /** Lugar en el índice. */
    orden: z.number(),
    /** Descripción: entre 110 y 155 caracteres (Bing marca las más largas). */
    seo: z.object({ titulo: z.string(), descripcion: z.string().min(110).max(155) }),
    /** Fechas visibles, las del sitemap y las de los datos estructurados (AAAA-MM-DD). */
    publicado: z.coerce.date(),
    actualizado: z.coerce.date(),
    /** Parámetro "origen" del evento contacto_whatsapp. */
    origen: z.string().startsWith('guia-'),
    /** Página /hoteles/<slug> que enlaza a esta guía. Sin él, ninguna. */
    servicio: z.enum(['asistente-whatsapp', 'pagina-web', 'google']).optional(),
    /** Las 2 o 3 frases que se entienden solas (Google y las IA suelen citarlas). */
    respuestaCorta: z.string(),
    /** Preguntas visibles y del FAQPage. "respuesta" va sin Markdown; el enlace, aparte. */
    faqs: z.array(z.object({
      pregunta: z.string(),
      respuesta: z.string(),
      enlace: z.object({ texto: z.string(), url: z.string().url() }).optional(),
    })).min(3).max(5),
    relacionadas: z.array(reference('guias')).min(1).max(2),
    masInformacion: z.object({ texto: z.string(), href: z.string().startsWith('/') }),
    cierre: z.object({ titulo: z.string(), bajada: z.string(), mensajeWhatsApp: z.string() }),
    /** Fuentes oficiales: se publican al final de la guía. Abrirlas antes de agregarlas. */
    fuentes: z.array(z.object({ texto: z.string(), url: z.string().url() })).min(1),
  }),
});

export const collections = { guias };
