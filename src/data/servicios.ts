// Servicios para otros negocios (los que no son hoteles), con sus nombres y frases ya
// publicados. Los usan /otros-negocios, el chat, el catálogo del negocio en los datos
// estructurados (Base.astro), las versiones Markdown y llms.txt.
// La oferta para hoteles está en src/data/hoteles.ts.

export type ServicioId = 'web' | 'visibilidad' | 'socio' | 'automatizacion';

export interface Servicio {
  id: ServicioId;
  titulo: string;
  descripcion: string;
  /** Ancla de la sección en /otros-negocios. */
  ancla: string;
}

export const servicios: Servicio[] = [
  {
    id: 'web',
    titulo: 'Páginas Web a Medida',
    descripcion: 'Webs rápidas y a medida, preparadas para Google y para asistentes de IA, con WhatsApp directo y medición de cada contacto.',
    ancla: 'paginas-web',
  },
  {
    id: 'visibilidad',
    titulo: 'Visibilidad en Google e IA',
    descripcion: 'Que te encuentren en Google Maps, en el buscador y en asistentes como ChatGPT o Gemini, con reseñas reales y la medición de cada contacto.',
    ancla: 'visibilidad-google',
  },
  {
    id: 'socio',
    titulo: 'Socio Tecnológico',
    descripcion: 'Dominio, hosting, web y proveedores en orden y a nombre de tu negocio. Nosotros hablamos el idioma técnico por ti.',
    ancla: 'socio-tecnologico',
  },
  {
    id: 'automatizacion',
    titulo: 'Asistente virtual y automatización',
    descripcion: 'Conecta Google Calendar, Sheets y tu correo para que tus tareas repetitivas se hagan solas.',
    ancla: 'automatizacion',
  },
];

export function servicioPorId(id: ServicioId): Servicio {
  const s = servicios.find((x) => x.id === id);
  if (!s) throw new Error(`No existe el servicio "${id}" en src/data/servicios.ts`);
  return s;
}
