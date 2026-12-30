// /hoteles/<slug>.md: versión Markdown de cada página de módulo, generada desde src/data.
import type { APIContext } from 'astro';
import { paginasServicio, type PaginaServicio } from '../../data/paginasServicio';
import { markdownServicio, respuestaTexto } from '../../lib/markdown';
import { obtenerGuias } from '../../lib/guias';

export function getStaticPaths() {
  return paginasServicio.map((pagina) => ({ params: { slug: pagina.slug }, props: { pagina } }));
}

export const GET = async ({ props }: APIContext<{ pagina: PaginaServicio }>) =>
  respuestaTexto(markdownServicio(props.pagina, await obtenerGuias()), 'text/markdown');
