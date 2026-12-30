// /guias/<slug>.md: versión Markdown de cada guía, generada desde src/content/guias.
import type { APIContext } from 'astro';
import { getEntries } from 'astro:content';
import { markdownGuia, respuestaTexto } from '../../lib/markdown';
import { obtenerGuias, type Guia } from '../../lib/guias';

export async function getStaticPaths() {
  return (await obtenerGuias()).map((guia) => ({ params: { slug: guia.id }, props: { guia } }));
}

export const GET = async ({ props }: APIContext<{ guia: Guia }>) =>
  respuestaTexto(markdownGuia(props.guia, await getEntries(props.guia.data.relacionadas)), 'text/markdown');
