// /llms.txt: resumen del sitio para asistentes de IA, generado desde src/data.
import { llmsTxt, respuestaTexto } from '../lib/markdown';
import { obtenerGuias } from '../lib/guias';

export const GET = async () => respuestaTexto(llmsTxt(await obtenerGuias()), 'text/plain');
