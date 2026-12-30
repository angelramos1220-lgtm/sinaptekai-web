// /sitemap.xml, generado desde src/data/sitio.ts (rutasSitemap).
// No incluye la página de gracias ni la 404, ni las variantes .html.
import { negocio } from '../data/negocio';
import { rutasSitemap } from '../data/sitio';
import { respuestaTexto } from '../lib/markdown';
import { fechaIso, obtenerGuias, rutaGuia } from '../lib/guias';

export const GET = async () => {
  // Las páginas que salen de src/data se dan por actualizadas el día de la publicación.
  const hoy = new Date().toISOString().slice(0, 10);
  const guias = (await obtenerGuias()).map((g) => ({ ruta: rutaGuia(g), prioridad: '0.7', frecuencia: 'monthly', actualizado: fechaIso(g.data.actualizado) }));
  const urls = [...rutasSitemap, ...guias].map(
    (r) => `  <url>
    <loc>${new URL(r.ruta, negocio.url).href}</loc>
    <lastmod>${r.actualizado ?? hoy}</lastmod>
    <changefreq>${r.frecuencia}</changefreq>
    <priority>${r.prioridad}</priority>
  </url>`,
  );
  return respuestaTexto(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`, 'application/xml');
};
