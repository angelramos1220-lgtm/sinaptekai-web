// /guias.md: versión Markdown del índice de guías.
import { markdownIndiceGuias, respuestaTexto } from '../lib/markdown';
import { obtenerGuias } from '../lib/guias';

export const GET = async () => respuestaTexto(markdownIndiceGuias(await obtenerGuias()), 'text/markdown');
