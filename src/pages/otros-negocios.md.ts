// /otros-negocios.md: versión Markdown de /otros-negocios, generada desde src/data.
import { markdownOtrosNegocios, respuestaTexto } from '../lib/markdown';

export const GET = () => respuestaTexto(markdownOtrosNegocios(), 'text/markdown');
