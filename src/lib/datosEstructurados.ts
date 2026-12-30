// Datos estructurados (JSON-LD) de las páginas internas. El del negocio
// (ProfessionalService) lo pone Base.astro en todas las páginas.

import { negocio } from '../data/negocio';
import type { PaginaServicio, PreguntaFrecuente } from '../data/paginasServicio';

const url = (ruta: string) => new URL(ruta, negocio.url).href;

/** Audiencia de la oferta para hoteles (schema.org/BusinessAudience). */
export const audienciaHoteles = { '@type': 'BusinessAudience', audienceType: 'Hoteles y hospedajes' } as const;

export interface MigaRuta {
  texto: string;
  /** Ruta limpia. La última miga (la página actual) también la lleva. */
  ruta: string;
}

/** BreadcrumbList: Inicio › … › página actual. */
export function migasJsonLd(migas: MigaRuta[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: migas.map((miga, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: miga.texto,
      item: url(miga.ruta),
    })),
  };
}

/** FAQPage con las preguntas visibles en la página. */
export function faqJsonLd(preguntas: PreguntaFrecuente[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: preguntas.map((p) => ({
      '@type': 'Question',
      name: p.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
    })),
  };
}

/** Article de una guía: autor, fechas y SynaptekAI como editor. */
export function articuloJsonLd(a: { titulo: string; descripcion: string; ruta: string; publicado: string; actualizado: string }): object {
  const organizacion = { '@type': 'Organization', '@id': `${negocio.url}/#organizacion`, name: negocio.nombre, url: `${negocio.url}/` };
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.titulo,
    description: a.descripcion,
    inLanguage: 'es-PE',
    mainEntityOfPage: url(a.ruta),
    image: `${negocio.url}/assets/og-image.jpg`,
    datePublished: a.publicado,
    dateModified: a.actualizado,
    author: { '@type': 'Person', name: negocio.autor.nombre, jobTitle: negocio.autor.cargo, worksFor: organizacion },
    publisher: { ...organizacion, logo: { '@type': 'ImageObject', url: `${negocio.url}/assets/favicon-512x512.png` } },
  };
}

/** Service con sus ofertas en soles (PEN). */
export function servicioJsonLd(pagina: PaginaServicio): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pagina.titulo,
    description: pagina.bajada,
    url: url(pagina.ruta),
    provider: { '@id': `${negocio.url}/#organizacion` },
    areaServed: { '@type': 'Country', name: negocio.ubicacion.paisNombre },
    audience: audienciaHoteles,
    ...(pagina.ofertas.length
      ? {
          offers: pagina.ofertas.map((o) => ({
            '@type': 'Offer',
            name: o.nombre,
            description: o.descripcion,
            priceCurrency: 'PEN',
            price: o.precio,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'PEN',
              // "desde" = precio mínimo; el resto son montos exactos.
              ...(o.unidad.includes('desde') ? { minPrice: o.precio } : { price: o.precio }),
              unitText: o.unidad,
            },
          })),
        }
      : {}),
  };
}
