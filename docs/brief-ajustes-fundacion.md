# Brief: descripciones más cortas y caso de la Fundación

Fecha: 29/12/2026. Rama: `astro`. Nada de `main` sin aprobación explícita de Arturo.

Siguen vigentes las reglas de `CLAUDE.md` y `docs/brief-hoteles.md`. No cambian los precios, los títulos, las URL ni los textos de Due Hotel y Aquamatic.

## 1. Descripciones para Google y Bing

Bing Webmaster Tools marcó como demasiado larga la descripción de la portada y la del asistente. Todas deben quedar entre 110 y 155 caracteres. Los montos siguen saliendo de `src/data/precios.ts`: abajo aparecen escritos solo para mostrar cómo queda el texto.

| Página | Hoy | Texto nuevo | Queda |
|---|---|---|---|
| `/` | 181 | Asistente de reservas por WhatsApp, página web y Google para hoteles y hospedajes del Perú. Más reservas directas, sin comisión por reserva. | 140 |
| `/hoteles/asistente-whatsapp` | 187 | Asistente de reservas en el mismo WhatsApp de tu hotel: cotiza con tus tarifas reales y avisa a recepción. Instalación desde S/800 · S/100/mes. | 143 |
| `/hoteles/pagina-web` | 158 | Página web para hoteles, rápida y pensada para el celular: habitaciones, tarifas, ubicación y reserva directa. S/900 – S/1,500, pago único. | 139 |
| `/precios` | 163 | Precios en soles: planes para hoteles y hospedajes, páginas web, visibilidad en Google y paquetes de automatización para otros negocios. | 136 |
| `/otros-negocios` | 160 | Páginas web y tiendas online a medida, visibilidad en Google e IA, soporte técnico y asistentes virtuales por WhatsApp para cualquier negocio. | 142 |

- `/hoteles/google` (148) y `/casos` (111) no cambian.
- La descripción de la portada (`negocio.descripcion`) también alimenta las redes, los datos estructurados y `llms.txt`. Revisa que en los tres se lea bien.
- En las páginas `/hoteles/…` cambia solo la descripción SEO. La bajada visible queda igual: hoy comparten texto, sepáralas.
- Agrega a `scripts/verificar.js` una comprobación: toda página del sitemap, salvo las legales y `/bot`, tiene una descripción de 160 caracteres o menos.

## 2. Caso: Fundación Juventud que Transforma

Sandra, la representante legal, autorizó mostrar el sitio de la fundación como ejemplo (29/12/2026, lo confirmó Arturo). La autorización cubre el nombre, una captura y el enlace a fundajutrans.org.

Dónde va: en `/casos`, en el grupo de otros negocios y después de Aquamatic, y en la sección de páginas web de `/otros-negocios`. **No va en la portada ni en las páginas `/hoteles/…`.**

Texto propuesto:

- **Nombre:** Fundación Juventud que Transforma
- **Chips:** Página web · Fundación sin ánimo de lucro · Chigorodó, Colombia
- **Problema:** Necesitaba un lugar propio en internet para presentar sus proyectos, su equipo y las formas de apoyarla.
- **Solución:** Diseñamos y construimos su página web a medida, con los colores de la fundación, pensada para el celular, con contacto directo por WhatsApp y medición con Google Analytics. El dominio está a nombre de la fundación.
- **Resultado:** En línea desde octubre de 2026.
- **Enlace:** Ver fundajutrans.org → (pestaña nueva, `rel="noopener"`)

Reglas:

- **Sin captura ni fotos.** En su sitio aparecen niños y las autorizaciones de imagen están pendientes. Además, los otros dos casos tampoco llevan imagen, así que las tarjetas quedan parejas.
- No digas que es un cliente que paga ni cuánto costó. No agregues cifras de impacto de la fundación.
- `casos.ts` necesita un campo opcional `enlace` (texto y URL). Vacío no se muestra; Due Hotel y Aquamatic quedan como están.
- El título del grupo en `/casos` pasa de «Otros negocios» a «Otros negocios y organizaciones».
- El caso debe salir también en la versión Markdown de `/casos` y en `llms.txt`.

## Orden de trabajo

1. Revisa `git status` y que `astro` esté al día con `main`.
2. Haz las dos partes, actualiza `docs/textos-nuevos.md` y `CLAUDE.md` si hace falta, y pasa `npm run check` y `scripts/verificar.js`.
3. Commit y push de `astro`. Pide el Deploy en `sitio-web-nuevo`, espera la confirmación y verifica en `https://nuevo.synaptekai.tech`.
4. DETENTE. Producción solo con aprobación explícita de Arturo.
