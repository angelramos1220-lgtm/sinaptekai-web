// /index.md: versión Markdown de la portada, generada desde src/data.
import { markdownPortada, respuestaTexto } from '../lib/markdown';
import { obtenerGuias } from '../lib/guias';

export const GET = async () => respuestaTexto(markdownPortada(await obtenerGuias()), 'text/markdown');
