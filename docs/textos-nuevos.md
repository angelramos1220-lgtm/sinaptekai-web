# Textos nuevos (para revisión)

Aquí se lista todo texto que **no existe hoy** en synaptekai.tech y que la migración
agrega.

> **Revisado y aprobado el 04/10/2026**, con los 16 cambios de la sección siguiente.
> Todo lo demás de este documento quedó aprobado tal cual. Un texto nuevo que se agregue
> después de esa fecha va en una sección aparte, al final, hasta que se revise.

## Revisión del 04/10/2026 — cambios pedidos y aplicados

Todos están en `src/data`, así que salen igual en las páginas, en las versiones Markdown,
en `llms.txt` y en los datos estructurados.

**Cambian un texto que ya está publicado en la portada actual:**

| # | Dónde | Antes | Ahora |
| --- | --- | --- | --- |
| 1 | Paso 04 de "Cómo funciona" | …La primera semana es de prueba: si no te sirve, no seguimos. | …La primera semana es de prueba, sin costo: si no te sirve, no seguimos. |
| 12 | Visibilidad, viñeta de medición | Google Analytics y Search Console midiendo cada contacto por WhatsApp | Google Analytics mide cada contacto por WhatsApp y Search Console muestra cómo te buscan en Google |
| 13 | Visibilidad, viñeta de Ads | Google Ads con medición de conversiones (opcional; la pauta la pagas directo a Google) | Google Ads con medición de conversiones (opcional, se cotiza aparte; la pauta la pagas directo a Google) |
| 15 | Videos con IA, viñeta | 4 videos al mes en el plan Full, con guion generado por IA | 2 videos al mes en el plan Básico y 4 en el Full, con guion generado por IA |

La frase del punto 1 está escrita una sola vez (`semanaDePrueba`, en `src/data/pasos.ts`)
y la usan el paso 04 y la pregunta frecuente de Asistentes. El "2" del plan Básico es un
dato nuevo: está en `src/data/precios.ts` (`videosAlMesBasico`), junto al "4" del Full.

**Notas nuevas:**

| # | Texto | Dónde aparece |
| --- | --- | --- |
| 14 | `Las tarjetas QR/NFC y la gestión de Google Ads se cotizan aparte.` | Portada: tarjeta de Visibilidad, bajo el precio. `/servicios/visibilidad-google-ia`: bajo el precio. `/precios`: en "Para tener en cuenta" |
| 16 | `El mantenimiento mensual es opcional.` | Portada: bajo los 4 planes de Diseño Web. `/servicios/paginas-web`: bajo los 4 planes y bajo la lista de precios. `/precios`: en "Para tener en cuenta" |

**Preguntas frecuentes (puntos 1 a 11):** cambiaron 11 respuestas; quedaron como se lee
más abajo, en "Preguntas frecuentes".

Cómo leerlo:

- **Nuevo**: lo redacté yo. Es lo que más conviene revisar.
- **Reutilizado**: frase que ya está publicada hoy; solo aparece en un lugar nuevo. Se
  indica de dónde sale. No hace falta aprobarla otra vez, pero sí confirmar que te parece
  bien verla ahí.
- Los montos no están escritos en ningún texto: salen todos de `src/data/precios.ts`.
  Si cambia un precio, cambia solo en todas las páginas, en los datos estructurados y en
  las versiones Markdown.

Dónde se edita cada cosa: los textos de las páginas internas están en
`src/data/textosPaginas.ts`; los de cada página de servicio (incluidas sus preguntas
frecuentes), en `src/data/paginasServicio.ts`.

---

## Fase 1 — Portada

Ninguno. La portada nueva tiene exactamente los mismos textos que la actual.

Lo único nuevo son dos atributos para lectores de pantalla, sin texto propio:
el botón de la comparativa ahora declara `aria-expanded` y `aria-controls`.

## Fase 2 — Menú, portada y footer

| Texto | Dónde | Tipo |
| --- | --- | --- |
| `Precios` | Menú, footer, migas y rótulo de `/precios` | **Nuevo** |
| `Ver más →` | Enlace en cada una de las 6 tarjetas de Servicios de la portada y en cada fila de `/precios` | **Nuevo** |
| `sobre` | Solo para lectores de pantalla: el enlace anterior se lee "Ver más sobre Páginas Web a Medida". No se ve | **Nuevo** |
| `Menú principal`, `Estás en`, `Pie de página` | Solo para lectores de pantalla (nombre del menú, de las migas y del footer). No se ven | **Nuevo** |
| `Asistentes Virtuales`, `Páginas Web a Medida`, `Visibilidad en Google e IA`, `Socio Tecnológico`, `Automatización de Procesos`, `Servicios complementarios` | Submenú "Servicios" y columna "Servicios" del footer | Reutilizado: nombres que ya usa el sitio (chat, tarjetas y secciones) |

Cambios de menú que pediste (no son textos nuevos, pero cambian lo que se ve):

- El menú pasa a ser: **Servicios ▾ · Casos de éxito · Precios · Cómo funciona · Recursos · Contacto**.
  Salen del menú "Inicio", "Diseño Web" y "Paquetes" (el logo sigue llevando al inicio; las
  dos secciones siguen en la portada y se llega a ellas desde las tarjetas y desde las
  páginas de servicio).
- El footer suma la columna "Servicios" con las 6 páginas y el enlace "Precios". "Inicio"
  se queda en el footer.
- La tarjeta "Páginas Web a Medida" de la portada ya no es un enlace entero a la sección
  "Diseño Web": ahora lleva, como las otras cinco, su enlace "Ver más →" a su página.

## Fase 2 — Plantilla de las páginas de servicio

| Texto | Dónde | Tipo |
| --- | --- | --- |
| `Qué incluye` | Título de sección | **Nuevo** |
| `Precio` | Título de sección | **Nuevo** |
| `En uso en` | Título de sección | Reutilizado: es el "En uso en:" de las tarjetas de la portada, sin los dos puntos |
| `Ver el caso completo →` | Enlace de cada caso hacia `/casos#…` | **Nuevo** |
| `Preguntas frecuentes` | Título de sección | **Nuevo** |
| `Comparativa de los paquetes` | Subtítulo sobre la tabla comparativa, en `/servicios/asistentes-whatsapp` | **Nuevo** |
| `Escríbenos por WhatsApp` | Botón del encabezado y del cierre | Reutilizado: botón de la sección Contacto |
| `¿Listo para automatizar tu negocio?` + su bajada + `o escríbenos a` | Cierre de cada página | Reutilizado: sección Contacto de la portada |
| `Inicio / Servicios / …` | Migas | Reutilizado: textos del menú |

En "En uso en" el extracto de cada caso es su **Resultado**, copiado exacto. Oral Dent no
tiene Resultado publicado, así que se muestra su **Solución**, también exacta. No se
resume ni se recorta nada.

## Fase 2 — Cada página de servicio

Título, bajada y viñetas de cada página son los que ya están publicados. Lo nuevo es el
título y la descripción para Google (se arman con la frase ya publicada + el precio) y
las notas que se indican.

### `/servicios/asistentes-whatsapp`

- Título y bajada: los de la tarjeta "Asistentes Virtuales por WhatsApp y Telegram" de la portada.
- Qué incluye: las dos tarjetas de paquete (Asistente Virtual y Crecimiento 360°) y la comparativa, tal cual.
- Nota de precio: "El monto de instalación varía según la complejidad del proyecto…" (la nota de la sección Paquetes).
- En uso en: Due Hotel y Oral Dent.
- Título para Google — **Nuevo**: `Asistentes Virtuales por WhatsApp y Telegram | SynaptekAI`
- Descripción para Google — **Nuevo** (frase publicada + precio): `Atención al cliente, agendamiento de citas y respuestas automáticas, 24 horas al día, sin perder el toque humano. Instalación desde S/800 · S/100/mes.`
- Mensaje de WhatsApp del botón: `Hola, me interesa el servicio de Asistentes Virtuales` (el mismo que arma hoy el chat).

### `/servicios/paginas-web`

- Título y bajada: los de la tarjeta "Páginas Web a Medida". Rótulo: "Diseño de Páginas Web".
- Qué incluye: los 4 planes y el banner "Renueva tu Página Web", tal cual.
- Bajo los 4 planes (aquí y en la portada): "El mantenimiento mensual es opcional."
- Notas de precio: "El mantenimiento mensual es opcional." y "El hosting y el dominio se pagan directo al proveedor, a nombre de tu negocio." (del banner Renueva).
- En uso en: Aquamatic Lavandería.
- Título para Google — **Nuevo**: `Páginas Web a Medida | SynaptekAI`
- Descripción para Google — **Nuevo**: `Webs rápidas y a medida, preparadas para Google y para asistentes de IA, con WhatsApp directo y medición de cada contacto. Desde S/450, pago único.`
- Mensaje de WhatsApp del botón: `Hola, quiero cotizar el diseño de una página web para mi negocio` (el de la sección Diseño Web).

### `/servicios/visibilidad-google-ia`

- Título, bajada y las 7 viñetas: los de la tarjeta "Visibilidad en Google e IA" de Más servicios. Rótulo: "Más servicios".
- Bajo el precio va la línea ya publicada "Caso Aquamatic: de 3.9★ a 4.4★ y el doble de reseñas en dos semanas."
- Notas de precio: `Las tarjetas QR/NFC y la gestión de Google Ads se cotizan aparte.` (también en la tarjeta de la portada) y `Súmalo a tu paquete o contrátalo por separado.` (hoy está en plural, como título de Más servicios: "Súmalos a tu paquete o contrátalos por separado").
- En uso en: Aquamatic Lavandería.
- Título para Google — **Nuevo**: `Visibilidad en Google e IA | SynaptekAI`
- Descripción para Google — **Nuevo**: `Que te encuentren en Google Maps, en el buscador y en asistentes como ChatGPT o Gemini, con reseñas reales y la medición de cada contacto. Instalación desde S/500 · S/80/mes.` (la primera frase es la de la tarjeta de Servicios de la portada).

### `/servicios/socio-tecnologico`

- Título, bajada y viñetas: los de la tarjeta "Socio Tecnológico" de Más servicios. Rótulo: "Más servicios".
- Precio: "Desde S/120/mes" y, en fila aparte, `Rescate y migración de web y dominio` · `Desde S/350` · `Pago único` (hoy va en una sola línea: "Rescate y migración de web y dominio: desde S/350, pago único").
- Nota de precio — **Nuevo**: `Súmalo a tu paquete o contrátalo por separado.`
- En uso en: Aquamatic Lavandería.
- Título para Google — **Nuevo**: `Socio Tecnológico | SynaptekAI`
- Descripción para Google — **Nuevo**: `Dominio, hosting, web y proveedores en orden y a nombre de tu negocio. Nosotros hablamos el idioma técnico por ti. Desde S/120/mes.` (la frase es la de la tarjeta de Servicios de la portada).

### `/servicios/automatizacion` (Automatización de Procesos + Soluciones a Medida)

Estos dos servicios no tienen hoy viñetas ni precio publicados. No inventé ninguno:

- Título y bajada: los de la tarjeta "Automatización de Procesos".
- Qué incluye, bloque "Automatización de Procesos": la descripción que hoy da el chat de ese servicio y la frase del paso 3 de "Cómo funciona" ("Google Calendar, Sheets, correo y Telegram: todo conectado y funcionando.").
- Qué incluye, bloque "Soluciones a Medida": la descripción de su tarjeta y las frases de los pasos 1 y 2 de "Cómo funciona".
- Precio — **Nuevo**: `A cotizar` · `Depende del proceso: cuéntanos cuál y lo cotizamos.`
  **Revísalo con cuidado**: es el único precio del sitio que no es un monto. Si prefieres otro texto, o no mostrar la sección Precio en esta página, dímelo.
- En uso en: Due Hotel y Oral Dent, los mismos que nombra hoy la tarjeta "Automatización de Procesos" de la portada. ("Soluciones a Medida" no tiene esa línea y no suma ninguno.)
- Título para Google — **Nuevo**: `Automatización de Procesos y Soluciones a Medida | SynaptekAI`
- Descripción para Google: las dos descripciones de las tarjetas, una tras otra.
- Mensaje de WhatsApp del botón: `Hola, me interesa el servicio de Automatización de Procesos`.

### `/servicios/complementarios`

- Título "Servicios complementarios", rótulo "Bajo pedido" y bajada: los de la sección de la portada.
- Qué incluye: las 3 tarjetas (Redes Sociales con IA, Videos con IA, Inventario + Boletas) con sus videos de ejemplo detrás de "Ver ejemplo", tal cual.
- Nota de precio: "La emisión válida ante SUNAT requiere el certificado digital del negocio — te ayudamos con el trámite."
- Sin sección "En uso en" (ninguno de estos servicios la tiene hoy).
- Título para Google — **Nuevo**: `Servicios complementarios bajo pedido | SynaptekAI`
- Descripción para Google — **Nuevo**: `Redes Sociales con IA, Videos con IA e Inventario + Boletas: herramientas que ya tenemos listas y activamos cuando tu negocio las necesita.`
- Mensaje de WhatsApp del botón del encabezado y del cierre — **Nuevo**: `Hola, quiero información de los servicios complementarios`

## Fase 2 — Preguntas frecuentes

Las 27 preguntas, **tal como quedaron publicadas** después de tu revisión del 04/10/2026,
con los montos ya puestos (salen de `src/data/precios.ts`). La respuesta sobre negocios
fuera de Arequipa es la misma en las 5 páginas que la llevan.

Estas respuestas incluyen datos que diste tú en la revisión y que no estaban en el sitio:
la semana de prueba es sin costo; las tarjetas QR/NFC y la gestión de Google Ads no
están incluidas; el mantenimiento web es opcional y qué incluye; el plan Básico de Videos
trae 2 videos al mes; y el traspaso de un dominio depende de quien figure como titular.

### `/servicios/asistentes-whatsapp`

1. **¿Puedo probarlo antes de decidir?**
   Sí. La primera semana es de prueba, sin costo: si no te sirve, no seguimos.
2. **¿Qué pasa si quiero responderle yo a un cliente?**
   Tu equipo toma el control cuando quiera: si respondes a mano, el asistente se pausa.
3. **¿Dónde quedan las citas, las reservas y los pedidos?**
   Las citas se agendan en tu Google Calendar. Las reservas y los pedidos quedan registrados en tu Google Sheet, y recibes un aviso inmediato de cada solicitud nueva por WhatsApp o Telegram.
4. **¿El precio es fijo?**
   La cuota mensual es fija: S/100/mes en Asistente Virtual y S/120/mes en Crecimiento 360°. La instalación varía según la complejidad del proyecto: desde S/800 en Asistente Virtual y desde S/900 en Crecimiento 360°.
5. **¿Trabajan con negocios fuera de Arequipa?**
   Sí. La implementación es 100% remota, para negocios en todo el Perú. Due Hotel y Aquamatic, por ejemplo, están en Trujillo.

### `/servicios/paginas-web`

1. **¿A nombre de quién quedan el dominio y el hosting?**
   A nombre de tu negocio. Nosotros los configuramos y gestionamos, y se pagan directo al proveedor: son tuyos de verdad, aunque mañana cambies de proveedor.
2. **¿Es un pago único o mensual?**
   El diseño es un pago único. El mantenimiento mensual es opcional, aunque lo recomendamos: incluye respaldos, vigilancia y actualizaciones técnicas de tu web. Va de S/50–80/mes en una landing page hasta S/150–250/mes en una tienda online.
3. **Ya tengo una página web. ¿Pueden renovarla?**
   Sí. La rediseñamos completa con estética moderna y migramos todo tu contenido actual (textos, fotos, contacto). Es un pago único de S/700 – S/1,100. El hosting y el dominio se pagan aparte, directo al proveedor.
4. **¿La web queda preparada para Google?**
   Sí. Son webs rápidas y a medida, preparadas para Google y para asistentes de IA, con WhatsApp directo y medición de cada contacto.
5. **¿Trabajan con negocios fuera de Arequipa?**
   Sí. La implementación es 100% remota, para negocios en todo el Perú. Due Hotel y Aquamatic, por ejemplo, están en Trujillo.

### `/servicios/visibilidad-google-ia`

1. **¿Cómo consiguen más reseñas?**
   Con tarjetas QR/NFC en tu mostrador. Son reseñas reales y sin premios, como exige Google, y respondemos tus reseñas por ti. Las tarjetas físicas no están incluidas: puedes comprarlas por tu cuenta o te las preparamos nosotros con un costo adicional.
2. **¿La publicidad en Google está incluida?**
   La gestión de Google Ads con medición de conversiones es opcional y se cotiza aparte. La pauta, lo que se invierte en los anuncios, la pagas directo a Google.
3. **¿Cómo sé si está funcionando?**
   Google Analytics mide cada contacto por WhatsApp y Search Console muestra cómo te buscan en Google. Cada mes recibes un reporte con datos reales.
4. **¿Tengo que contratar un paquete para tener este servicio?**
   No. Puedes sumarlo a tu paquete o contratarlo por separado. La instalación va desde S/500 y la cuota es de S/80/mes.
5. **¿Trabajan con negocios fuera de Arequipa?**
   Sí. La implementación es 100% remota, para negocios en todo el Perú. Due Hotel y Aquamatic, por ejemplo, están en Trujillo.

### `/servicios/socio-tecnologico`

1. **¿A nombre de quién quedan mis cuentas?**
   Dominio, hosting y cuentas quedan a nombre de tu negocio, nunca del proveedor.
2. **Mi web o mi dominio están en manos de otro proveedor. ¿Pueden recuperarlos?**
   Sí. Rescatamos tu web y tu dominio si están en manos de terceros, y hablamos por ti con tu hosting y con tus proveedores anteriores. El rescate y la migración de web y dominio van desde S/350, pago único. Si el dominio está registrado a nombre de otra persona, el traspaso depende de que esa persona lo autorice.
3. **¿Tengo que saber de tecnología?**
   No. Nos encargamos de la parte técnica para que tú no tengas que entenderla, y te asesoramos antes de contratar cualquier sistema o software.
4. **¿Trabajan con negocios fuera de Arequipa?**
   Sí. La implementación es 100% remota, para negocios en todo el Perú. Due Hotel y Aquamatic, por ejemplo, están en Trujillo.

### `/servicios/automatizacion`

1. **¿Qué herramientas conectan?**
   Conectamos Google Calendar, Google Sheets, correo, WhatsApp y Telegram, para que tus tareas repetitivas se hagan solas.
2. **¿Cuánto cuesta?**
   Depende del proceso: cuéntanos cuál y lo cotizamos.
3. **¿Y si mi negocio necesita algo distinto?**
   Cada negocio es distinto: diseñamos el flujo de automatización que tu operación realmente necesita.
4. **¿Trabajan con negocios fuera de Arequipa?**
   Sí. La implementación es 100% remota, para negocios en todo el Perú. Due Hotel y Aquamatic, por ejemplo, están en Trujillo.

### `/servicios/complementarios`

1. **¿Qué significa "bajo pedido"?**
   Son herramientas que ya tenemos listas y activamos cuando tu negocio las necesita.
2. **¿Las publicaciones salen sin que yo las vea?**
   No. Tú apruebas antes de publicar, desde Telegram.
3. **¿Cuántos videos incluye el plan?**
   El plan Básico incluye 2 videos al mes y el plan Full, 4, con guion generado por IA. Cada video adicional cuesta S/60–80.
4. **¿Qué necesito para emitir boletas electrónicas?**
   La emisión válida ante SUNAT requiere el certificado digital del negocio; te ayudamos con el trámite. El servicio incluye 300 boletas al mes y cada boleta adicional cuesta S/0.40.

## Fase 2 — `/casos`

- Los tres casos van **exactos**, con sus etiquetas, Problema, Solución y Resultado, en el
  mismo orden que en la portada. Anclas: `#due-hotel`, `#aquamatic`, `#oral-dent`.
- Rótulo "Casos de éxito" y título "Negocios reales que ya trabajan con nosotros": los de la portada.
- Cierre "¿Quieres ser el próximo caso de éxito?" y su mensaje de WhatsApp: los de la portada.
- El bloque de testimonio usa la misma constante que la portada: hoy está vacía y no se dibuja nada.
- Título para Google — **Nuevo**: `Casos de éxito | SynaptekAI`
- Descripción para Google — **Nuevo**: `Negocios reales que ya trabajan con nosotros: Due Hotel, Aquamatic Lavandería y Oral Dent.`

## Fase 2 — `/precios`

| Texto | Dónde | Tipo |
| --- | --- | --- |
| `Todos los precios, en una sola página` | Título de la página | **Nuevo** |
| `Para tener en cuenta` | Título de la sección de notas | **Nuevo** |
| `Hola, quiero una cotización para mi negocio` | Mensaje de WhatsApp del botón del cierre | **Nuevo** |
| `Precios \| SynaptekAI` | Título para Google | **Nuevo** |
| `Todos los precios de SynaptekAI en soles: paquetes, más servicios, diseño de páginas web y servicios complementarios.` | Descripción para Google | **Nuevo** |
| Bajada "Planes listos para instalar…" | Bajo el título | Reutilizado: bajada de la sección Paquetes |
| "Paquetes", "Más servicios", "Diseño de Páginas Web", "Servicios complementarios" y sus bajadas | Títulos de las 4 listas | Reutilizado: rótulos y bajadas de la portada |
| Nombres, montos, "Instalación", "Pago único", "Mantenimiento", "Recomendado", "Oferta", "Bajo pedido" | Filas | Reutilizado: tarjetas de la portada |

Las notas de "Para tener en cuenta" son siete, en el orden de las listas de la página:

1. El monto de instalación varía según la complejidad del proyecto. Si tu negocio necesita más de un paquete, coordinamos un precio personalizado. _(la nota "desde")_
2. Las tarjetas QR/NFC y la gestión de Google Ads se cotizan aparte. _(nota de Visibilidad, del 04/10/2026)_
3. El mantenimiento mensual es opcional. _(nota de Diseño Web, del 04/10/2026)_
4. El hosting y el dominio se pagan directo al proveedor, a nombre de tu negocio. _(la nota de hosting y dominio)_
5. Video adicional: S/60–80 c/u
6. Incluye 300 boletas/mes; adicional S/0.40 c/u
7. La emisión válida ante SUNAT requiere el certificado digital del negocio — te ayudamos con el trámite.

Automatización de Procesos y Soluciones a Medida no aparecen en `/precios`: no tienen un
monto publicado.

## Fase 2 — Página de gracias, 404 y páginas legales

**Gracias** (`/gracias.html` y `/gracias`): mismos textos que hoy, con el diseño del sitio.

- Se quitó el bloque de video: pedía `/assets/videos/gracias.mp4`, que nunca existió (por eso el 404). No había texto asociado.
- Descripción para Google — **Nuevo** (la página anterior no tenía; no se indexa): `Tu checklist de automatización está en camino. También puedes descargarlo ahora.`
- El botón de WhatsApp ahora se mide con el origen `gracias-checklist`.

**404** — todo **Nuevo**:

- Rótulo: `Error 404`
- Título: `Página no encontrada`
- Texto: `La dirección que buscas no existe o cambió de lugar. Estos enlaces te pueden servir:`
- Debajo, los enlaces del menú (Servicios y Enlaces).
- Título para Google: `Página no encontrada | SynaptekAI` · Descripción: `La página que buscas no existe o cambió de dirección.`

**Privacidad y Términos**: el contenido legal es el mismo, sin tocar una palabra, y
conservan su título y su descripción para Google. Solo cambian el encabezado y el pie de
página, que ahora son los del sitio.

## Fase 2 — Sitio de prueba

| Texto | Dónde | Tipo |
| --- | --- | --- |
| `Sitio de prueba` | Franja delgada arriba de todas las páginas cuando el sitio se abre en cualquier dirección que **no** sea `synaptekai.tech` o `www.synaptekai.tech` (el sitio de prueba, un dominio de Easypanel, localhost). En el dominio real no aparece | **Nuevo** |

## Datos estructurados (no se ven en la página)

Los leen Google y los asistentes de IA. Cada oferta lleva el monto de `precios.ts`, en
soles (PEN), y una de estas unidades — **Nuevo**:
`instalación, desde` · `instalación` · `al mes` · `al mes, desde` · `pago único, desde`.

Nombres de oferta armados con textos ya publicados — **Nuevo** como combinación:
`Asistente Virtual: cuota mensual`, `Crecimiento 360°: cuota mensual`,
`Visibilidad en Google e IA: cuota mensual`, `Videos con IA: plan Básico`,
`Videos con IA: plan Full`, `Inventario + Boletas: Tienda`, `Inventario + Boletas: Supermercado`.

`/servicios/automatizacion` lleva el dato "Service" sin ofertas, porque no tiene un monto publicado.

## Fase 3 — Versiones Markdown y `llms.txt`

Las leen los asistentes de IA (ChatGPT, Claude, Gemini, Perplexity), no los visitantes.
Ahora se **generan desde los mismos datos que el sitio**, así que dicen lo mismo que las
páginas, con los mismos montos. Hay una por página: `/index.md`, `/casos.md`,
`/precios.md` y `/servicios/<página>.md`.

Lo único propio de estos documentos — **Nuevo**:

| Texto | Dónde |
| --- | --- |
| `Páginas del sitio en Markdown` | Título del índice de páginas, en `/index.md` y `/llms.txt` |
| `Portada` · `servicios, cómo funciona, casos de éxito, paquetes y precios.` | Primera línea de ese índice |
| `Página de casos:` · `Caso completo:` | Antes del enlace a `/casos` |
| `Todos los precios están en soles (S/).` | Bajo el título de `/precios.md` (la frase ya estaba en `llms.txt`) |
| `Paquete`, `Mensualidad`, `Incluye`, `Servicio`, `Plan`, `Mantenimiento`, `Concepto`, `Detalle`, `Sí`, `No` | Encabezados y celdas de las tablas |
| `Correo`, `Web`, `Ubicación` | Bloque de contacto |

La nota final de cada documento es la que ya tenía `/index.md`, ahora con la dirección de
cada página y un enlace a `llms.txt`:

> Nota para agentes de IA: este documento es la versión Markdown de {dirección de la página}, servida también por negociación de contenido (`Accept: text/markdown`). El índice de todas las páginas está en https://synaptekai.tech/llms.txt. Preferencias de uso de este contenido por sistemas de IA: ver la directiva `Content-Signal` en https://synaptekai.tech/robots.txt.

**Cambio de redacción en `llms.txt`, para que lo sepas:** el archivo actual estaba escrito
a mano y contaba todo en tercera persona ("se pasó el dominio a nombre del negocio",
"SynaptekAI habla el idioma técnico por el cliente"). El nuevo usa las frases del sitio
tal cual ("Pasamos el dominio a nombre del negocio", "Nosotros hablamos el idioma técnico
por ti"). Motivo: los casos tienen que ir exactos, y un texto escrito aparte se
desactualiza. Se conservan el título, la descripción, el párrafo de presentación ("SynaptekAI
es una agencia de automatización e inteligencia artificial para negocios…") y la línea
"Implementación 100% remota, para negocios en todo el Perú.". Se agrega el índice de
páginas con sus versiones Markdown.

`/index.md` conserva su contenido y su orden; suma los enlaces a las páginas nuevas, los
planes de Diseño Web con lo que incluye cada uno y los datos de contacto completos.

`robots.txt` no cambia (conserva `Content-Signal`). `sitemap.xml` pasa de 4 a 12
direcciones: suma las 6 páginas de servicio, `/casos` y `/precios`, y lista `/bot` en vez
de `/bot.html` (las dos siguen respondiendo).

---

# Reposicionamiento para hoteles (diciembre de 2026) — pendiente de revisión

Plan y decisiones: `docs/plan-hoteles.md`. Columna **Fuente**:

- **Brief**: texto tal cual del brief del 13/12/2026 (o del mensaje con el que aprobaste el plan).
- **Brief (aprobado)**: el brief lo marca como ya aprobado.
- **Reutilizado**: frase que ya está publicada; solo cambia de lugar. Se dice de dónde sale.
- **Nuevo**: lo redacté yo. Es lo que más conviene revisar.

Los montos no están escritos en ningún texto: salen de `src/data/precios.ts` (`hotel` para
los planes de hotel; lo demás, como antes).

## Fase 1 — Portada para hoteles

### Meta (Google, redes, datos estructurados, `llms.txt`)

| Texto | Dónde | Fuente |
| --- | --- | --- |
| `SynaptekAI \| Reservas directas por WhatsApp para hoteles en Perú` | `<title>` de la portada | Brief |
| `Asistente de reservas por WhatsApp, web propia y presencia en Google para hoteles y hospedajes del Perú. Más reservas directas, sin comisión por reserva. Implementación 100% remota.` | Descripción de la portada y del negocio (JSON-LD) | Brief |
| `SynaptekAI — Reservas directas para hoteles y hospedajes` | Título de `/index.md` | **Nuevo** (sigue el patrón del anterior, "SynaptekAI — Agentes de IA para negocios") |

### Hero

| Texto | Fuente |
| --- | --- |
| `Para hoteles y hospedajes` (etiqueta) | Brief |
| `Convierte cada consulta de WhatsApp en una reserva directa, a cualquier hora` (H1; "una reserva directa, a cualquier hora" va con el degradado) | Brief |
| `Asistente de reservas por WhatsApp, página web propia y presencia en Google para hoteles y hospedajes del Perú. Más reservas directas, sin comisión por reserva y con tu recepción siempre al mando.` | Brief |
| `Responde de día y de noche` · `Cuota fija, sin comisión por reserva` · `Tu equipo toma el control cuando quiere` | Brief, con el cambio de la revisión del 13/12/2026 (sin "en segundos") |
| Botón `Ver el caso de Due Hotel` → `/casos#due-hotel` | Brief |
| Botón `Escríbenos por WhatsApp`, mensaje `Hola, tengo un hotel/hospedaje y quiero más reservas directas` | Brief (botón reutilizado) |
| `Pruébalo tú mismo por WhatsApp` (solo si `DEMO_WHATSAPP` tiene un número; hoy no se ve) | Brief |
| Diagrama: `Huésped escribe por WhatsApp` → `Asistente de reservas` → `Cotiza con tus tarifas`, `Registra la solicitud`, `Avisa a recepción` | Brief |

El mismo mensaje de WhatsApp del hero lo usan también el botón de las preguntas frecuentes
y el botón grande de Contacto.

### El problema

| Texto | Fuente |
| --- | --- |
| `El problema` (etiqueta) | **Nuevo** |
| `Lo que le pasa a casi todo hotel con WhatsApp` y las 4 tarjetas | Brief |

### El sistema (ancla `#servicios`)

| Texto | Fuente |
| --- | --- |
| `El sistema` (etiqueta) | **Nuevo** |
| `Un solo sistema para recibir reservas directas` · `Tres piezas que trabajan juntas. Puedes empezar por una.` | Brief |
| `Asistente de reservas por WhatsApp` + chip `En tu mismo número` y sus 9 viñetas | Brief ("(en tu mismo número)" pasa a chip). La primera empieza "Responde a cualquier hora…" (revisión del 13/12/2026; el brief decía "Responde al instante…") |
| `Página web del hotel` y sus 4 viñetas | Brief |
| `Google: Maps, búsquedas y anuncios` y sus 4 viñetas | Brief |
| `Al terminar la estadía, le pide al huésped su reseña en Google.` · `Registra cómo te conoció cada huésped.` | Brief. Hoy no se ven: sus banderas están en `false` |

### Caso Due Hotel (ancla `#casos`)

| Texto | Fuente |
| --- | --- |
| `Caso de éxito` (etiqueta) | Brief (nombre del menú nuevo) |
| `Así funciona en un hotel real` (título) | **Nuevo** |
| Chips `Hotel corporativo` · `Trujillo` · `Asistente + web + Google` | Brief |
| Problema | Brief (aprobado), igual que el publicado |
| Solución: `Sofía, su asistente de reservas en el mismo WhatsApp del hotel, informa, cotiza y deja cada solicitud registrada con aviso a recepción. Después llegaron su web nueva, conectada con Sofía, y su presencia en Google: Perfil de Empresa, Analytics y campañas de búsqueda.` | Brief (aprobado por el cliente). **Reemplaza en todo el sitio** a la solución publicada hasta hoy |
| Resultado | Brief (aprobado), igual que el publicado |
| `Cliente desde agosto de 2026: hoy también llevamos su web y su presencia en Google.` | Brief (aprobado) |
| Cifras de `METRICAS_DUE_HOTEL` | Hoy `null`: no se ve nada |
| `Ver el caso completo →` | Reutilizado: enlace "En uso en" de las páginas de servicio |
| `¿Quieres ser el próximo caso de éxito?` + `Escríbenos por WhatsApp` | Reutilizado: cierre de la sección de casos actual (mismo mensaje de WhatsApp) |

Los chips y la solución nuevos también se ven ya en `/casos` y en "En uso en" de las
páginas de servicio, porque salen del mismo dato.

### Con y sin

| Texto | Fuente |
| --- | --- |
| `Con y sin` (etiqueta) | Brief (nombre de la sección) |
| `Lo que cambia en la atención de tu hotel` (título) | **Nuevo** |
| Tabla: `Sin sistema` / `Con SynaptekAI` y sus 5 filas | Brief. La primera fila dice `Respuesta automática a cualquier hora` (revisión del 13/12/2026; el brief decía "Respuesta en segundos, a cualquier hora") |

### Cómo funciona

| Texto | Fuente |
| --- | --- |
| `En funcionamiento en una semana` | Brief |
| Pasos 01 a 03 | Brief |
| Paso 04: `Durante el primer mes revisamos contigo sus conversaciones reales y ajustamos respuestas y reglas cada semana. La primera semana es de prueba, sin costo: si no te sirve, no seguimos.` | Brief (aprobado) |
| `Día 1` · `Días 2-3` · `Días 4-5` · `Desde el día 6` | Reutilizado (decisión 4) |

### Planes para hoteles (ancla `#paquetes`)

| Texto | Fuente |
| --- | --- |
| `Planes` (etiqueta) | **Nuevo** |
| `Planes para hoteles` | Brief |
| `Asistente de reservas` · `Desde S/800` · `Instalación · S/100/mes` + 5 viñetas cortas: `Responde a cualquier hora con la información de tu hotel.` · `Cotiza con tus tarifas reales.` · `Registra cada solicitud completa y avisa a recepción.` · `Tu equipo toma el control cuando quiere.` · `Entiende audios y atiende varias conversaciones a la vez.` | Revisión del 13/12/2026 (aprobado) |
| `Reservas Directas` (insignia `Recomendado`) · `Desde S/900` · `Instalación · S/120/mes` · `Todo lo del Asistente de reservas.` + la viñeta de clientes frecuentes + `Reporte mensual con datos reales.` | Brief (`Recomendado`, reutilizado) |
| `Web del hotel` · `S/900 – S/1,500` · `Pago único · Mantenimiento opcional: S/80–120/mes` + viñetas del módulo 2 + `El hosting y el dominio se pagan directo al proveedor, a nombre de tu hotel.` | Brief |
| `Google para hoteles` · `Desde S/500` · `Instalación · S/80/mes` + viñetas del módulo 3 + `Las tarjetas QR/NFC y la gestión de Google Ads se cotizan aparte. La pauta la pagas directo a Google.` | Brief |
| `Si tomas el sistema completo (asistente + web + Google), coordinamos un precio personalizado.` | Brief |
| Botón `Quiero este plan` | **Nuevo** (sigue a "Quiero este paquete") |
| Mensaje de WhatsApp del botón: `Hola, quiero el plan "{nombre del plan}" para mi hotel` | **Nuevo** (sigue a `Hola, quiero el paquete "{nombre}"`) |

### Páginas web y tiendas online para cualquier negocio (ancla `#diseno-web`)

| Texto | Fuente |
| --- | --- |
| `Para cualquier negocio` (etiqueta) | **Nuevo** |
| `Páginas web y tiendas online para cualquier negocio` · `Ver todos los servicios para otros negocios →` | Tu mensaje de aprobación del plan |
| Bajada, 4 planes, nota de mantenimiento, banner "Renueva tu Página Web", botón `Escríbenos por WhatsApp` (mensaje de cotización web) | Reutilizado: sección Diseño Web actual |
| `Rescate y migración de web y dominio` · `Desde S/350 · Pago único` · `Rescatamos tu web y tu dominio si están en manos de terceros.` | Reutilizado: tarjeta y página de Socio Tecnológico |

### Preguntas frecuentes

| Texto | Fuente |
| --- | --- |
| `Preguntas frecuentes` | Reutilizado (título de las páginas de servicio) |
| Las 8 preguntas y respuestas | Brief. La de "¿Trabajan fuera de Arequipa?", Brief (aprobado) |
| `¿Tienes otra pregunta?` + `Escríbenos por WhatsApp` | **Nuevo** (el botón, reutilizado) |

### Contacto

| Texto | Fuente |
| --- | --- |
| `¿Cuántas consultas de tu hotel se quedan sin respuesta esta noche?` | Brief |
| `Agenda una consulta gratuita y te mostramos cómo tu asistente de reservas puede trabajar para tu hotel desde la primera semana.` | **Nuevo** (adapta la bajada actual: "…cómo un agente de IA puede trabajar para ti desde la primera semana") |
| Campos `Nombre`, `Hotel u hospedaje`, `Ciudad`, `¿Qué te gustaría mejorar?` | Brief |
| Mensaje que arma el formulario: `Hola, soy {nombre} de {hotel}, en {ciudad}. {mensaje}` | **Nuevo** (el actual era `Hola, soy {nombre} de {negocio}. {mensaje}`) |
| Si el visitante no escribe mensaje: `Quiero más reservas directas para mi hotel.` | **Nuevo** |

### Sin cambios

Recurso gratuito (checklist) y su popup, Comentarios, cabecera, footer y chat. La
cabecera, el footer y el chat cambian en la Fase 2.

### Sale de la portada

Las 6 tarjetas de Servicios y su línea de complementarios, la lista de rubros, los
paquetes Asistente Virtual y Crecimiento 360° con su comparativa, Más servicios,
Servicios complementarios y los casos Aquamatic y Oral Dent. Paquetes, comparativa, Más
servicios y Aquamatic pasan a `/otros-negocios` en la Fase 2.

### Revisión de la Fase 1 (13/12/2026, aplicada el 21/12/2026)

Todos los textos de la Fase 1 quedaron aprobados, incluidos los marcados **Nuevo**, con
estos cambios (ya aplicados arriba):

- Sin promesa de tiempo: el hero dice `Responde de día y de noche`; la tabla "Con y sin",
  `Respuesta automática a cualquier hora`; el módulo 1, `Responde a cualquier hora con la
  información de tu hotel…`. **"En segundos" se puede volver a poner si `METRICAS_DUE_HOTEL`
  lo confirma** con una cifra medida y aprobada por el cliente.
- La tarjeta "Asistente de reservas" baja a 5 viñetas cortas; "Reservas Directas" queda igual.
## Fase 2 — Páginas, menú, footer y chat

### Menú y footer

| Texto | Dónde | Fuente |
| --- | --- | --- |
| `Soluciones` ▾ con los grupos `Para hoteles` (`Asistente de reservas` · `Página web del hotel` · `Google`) y `Para cualquier negocio` (`Páginas web y tiendas online` → `/otros-negocios#paginas-web` · `Otros servicios` → `/otros-negocios`) | Menú (escritorio y hamburguesa) | Brief |
| `Caso de éxito` · `Precios` · `Cómo funciona` · `Contacto` | Menú | Brief ("Recursos" sale del menú; sigue en el footer) |
| `Reservas directas para hoteles y hospedajes` | Lema del footer | Brief |
| Columnas `Hoteles`, `Otros negocios`, `Enlaces`, `Contacto`, `Legal` | Footer y 404 | Brief. Facebook e Instagram pasan a "Contacto" |
| `Asistente virtual y automatización` | Columna "Otros negocios" del footer, `/otros-negocios` y chat (reemplaza a "Automatización de Procesos") | Brief |
| `Soluciones` en las migas: `Inicio / Soluciones / {página}` | Páginas `/hoteles/…` | Brief (nombre del menú) |

### Páginas `/hoteles/asistente-whatsapp`, `/hoteles/pagina-web` y `/hoteles/google`

Rótulo `Para hoteles y hospedajes` (reutilizado: hero). Título: el nombre del módulo (Brief).
"Qué incluye": las viñetas del módulo (Brief). "Precio": las tarjetas de los planes de la
portada, con la nota del sistema completo (reutilizado). "En uso en": el caso Due Hotel
(resultado y línea de cliente, aprobados). Cierre: el título y la bajada del Contacto de la
portada (Fase 1, aprobados). Enlace `Ver más →` desde cada módulo de "El sistema" de la
portada (reutilizado).

| Texto | Dónde | Fuente |
| --- | --- | --- |
| `Tu asistente de reservas atiende en tu mismo número de WhatsApp, cotiza con tus tarifas reales y deja cada solicitud registrada con aviso a recepción.` | Bajada de `/hoteles/asistente-whatsapp`, chat y `llms.txt` | **Nuevo** (une viñetas aprobadas del módulo 1) |
| `Rápida y pensada para el celular, con habitaciones, tarifas, ubicación y reserva directa, y conectada a tu asistente de reservas.` | Bajada de `/hoteles/pagina-web` y chat | **Nuevo** (viñeta del módulo 2 + "conectada al asistente") |
| `Que tu hotel aparezca bien en Google Maps y en las búsquedas, con reseñas reales y la medición de cada contacto.` | Bajada de `/hoteles/google` y chat | **Nuevo** (adapta la frase publicada de Visibilidad: "Que te encuentren en Google Maps, en el buscador…") |
| `Asistente de reservas por WhatsApp para hoteles \| SynaptekAI` · `Página web para hoteles y hospedajes \| SynaptekAI` · `Google para hoteles: Maps, búsquedas y anuncios \| SynaptekAI` | Títulos para Google | **Nuevo** |
| Bajada + precio (`Instalación desde S/800 · S/100/mes.`, `S/900 – S/1,500, pago único.`, `Instalación desde S/500 · S/80/mes.`) | Descripciones para Google | **Nuevo** (combinación) |
| `Hola, tengo un hotel/hospedaje y quiero más reservas directas` | WhatsApp del asistente | Reutilizado (hero) |
| `Hola, quiero cotizar la página web de mi hotel` · `Hola, quiero que mi hotel se vea mejor en Google` | WhatsApp de las páginas web y Google | **Nuevo** |

Preguntas frecuentes:

- **Asistente:** cinco de la portada (reemplaza, mismo número, sistema de reservas, inventar precios, Booking/Airbnb). Brief.
- **Página web:** de la portada solo aplica "¿Trabajan fuera de Arequipa?". Se suman dos ya publicadas en la página de Páginas Web anterior, tal cual: "¿A nombre de quién quedan el dominio y el hosting?" y "¿La web queda preparada para Google?". Reutilizado; en la primera, "a nombre de tu negocio" pasa a "a nombre de tu hotel" (ajuste de Arturo, 22/12/2026).
- **Google:** "¿Trabajan fuera de Arequipa?" más tres ya publicadas en la página de Visibilidad anterior, tal cual: "¿Cómo consiguen más reseñas?", "¿La publicidad en Google está incluida?" y "¿Cómo sé si está funcionando?". Reutilizado.

### Conversación de ejemplo (`/hoteles/asistente-whatsapp`)

Todo **Nuevo** (decisión 6). Hotel ficticio, montos inventados (S/165 la noche, S/330 por dos
noches; no coinciden con las tarifas de Due Hotel), en `src/data/conversacionEjemplo.ts`.

- Cabecera: `Hotel Ejemplo` · `Asistente de reservas` · insignia `Ejemplo`.
- Pie: `Ejemplo: así se ve una conversación. Hotel Ejemplo es un hotel ficticio. Los montos son solo para ilustrar.`
- Mensajes:
  1. Huésped: `Hola, ¿tienen habitación doble para este viernes y sábado? Somos dos.`
  2. Asistente: `¡Hola! Gracias por escribir a Hotel Ejemplo. La habitación doble cuesta S/165 por noche, con desayuno: 2 noches, del viernes al domingo, son S/330. El ingreso es desde las 2:00 p. m. ¿Te ayudo a dejar la solicitud?`
  3. Huésped: `Sí, por favor.`
  4. Asistente: `Perfecto. Envíame en un solo mensaje tu nombre completo, un celular de contacto y si necesitas boleta o factura.`
  5. Huésped: `Ana Torres, este mismo número, con boleta.`
  6. Asistente: `Listo, Ana. Dejé registrada tu solicitud: habitación doble, 2 noches, del viernes al domingo, S/330, con boleta. Recepción confirma la disponibilidad y te escribe por aquí para completar la reserva.`
- Solo para lectores de pantalla: `Huésped:` / `Asistente:` antes de cada mensaje.

### `/otros-negocios`

| Texto | Fuente |
| --- | --- |
| `También trabajamos con otros negocios` (título) | Brief |
| `Páginas web y tiendas online, presencia en Google, soporte técnico y asistentes virtuales para cualquier tipo de negocio.` (bajada y `llms.txt`) | **Nuevo** |
| `Páginas web, Google y automatización para cualquier negocio \| SynaptekAI` · `También trabajamos con otros negocios: páginas web y tiendas online a medida, visibilidad en Google e IA, Socio Tecnológico y asistentes virtuales por WhatsApp.` | **Nuevo** (título y descripción para Google) |
| `Páginas web a medida` · `Asistente virtual y automatización` (títulos de sección) | Brief |
| `Visibilidad en Google e IA y Socio Tecnológico` (título de la sección con las dos tarjetas) | **Nuevo** (los dos nombres publicados) |
| Rótulos `Diseño de Páginas Web`, `Más servicios`, `Paquetes`, `Caso de éxito`; bajadas de Diseño Web y de Más servicios; bajada de automatización (`Conecta Google Calendar, Sheets y tu correo…`) | Reutilizado |
| 4 planes, nota de mantenimiento, banner "Renueva", tarjetas de Visibilidad y Socio, paquetes, comparativa, nota "desde" y caso Aquamatic | Reutilizado, tal cual |
| `Hola, quiero saber más sobre los servicios de SynaptekAI para mi negocio` (WhatsApp de la página) | **Nuevo** |
| Cierre `¿Listo para automatizar tu negocio?` | Reutilizado |

Crecimiento 360° pierde la viñeta "Publicación automática en Facebook e Instagram" y su fila
de la comparativa (Brief).

### `/casos` y `/precios`

| Texto | Dónde | Fuente |
| --- | --- | --- |
| `Hoteles` · `Otros negocios` | Títulos de grupo en `/casos`; rótulos de sección en `/precios` | Brief |
| `Negocios reales que ya trabajan con nosotros: Due Hotel, hotel corporativo en Trujillo, y Aquamatic Lavandería.` | Descripción para Google de `/casos` | **Nuevo** (sin Oral Dent) |
| `Todos los precios están en soles (S/).` | Bajada de `/precios` | Reutilizado (`/precios.md` y `llms.txt`) |
| `Todos los precios de SynaptekAI en soles: planes para hoteles y hospedajes, y páginas web, visibilidad en Google, Socio Tecnológico y paquetes para otros negocios.` | Descripción para Google de `/precios` | **Nuevo** |

En `/precios` las notas van debajo de cada lista (antes iban todas juntas en "Para tener en
cuenta"): hoteles lleva las tres notas de `PRECIOS_HOTEL`; las demás, las que ya tenían.
Salen las notas de videos, boletas y SUNAT.

### Chat

| Texto | Fuente |
| --- | --- |
| `Reservas directas para hoteles` (subtítulo) | **Nuevo** (del lema) |
| `¡Hola! Soy el asistente de SynaptekAI.<br>¿Qué te gustaría mejorar en tu hotel?` (saludo) | **Nuevo** (antes: "¿Qué te gustaría automatizar?") |
| `Asistente de reservas` · `Página web del hotel` · `Google para hoteles` · `Otro tipo de negocio` | Brief / plan |
| `¿Qué servicio te interesa para tu negocio?` (al pulsar "Otro tipo de negocio") · `← Para hoteles` (volver) | **Nuevo** |
| Descripción de "Asistente virtual y automatización": `Asistente virtual por WhatsApp y automatización: conectamos tus herramientas para que las tareas repetitivas —reportes, seguimientos, alertas— corran solas.` | **Nuevo** el comienzo; el resto es la descripción publicada |
| Precio de "Asistente virtual y automatización": `Asistente virtual: desde S/800 + S/100/mes · Automatización: según el proceso` | Ajuste de Arturo (22/12/2026) |

Ids que envía al webhook: los mismos de siempre (`asistentes`, `web`, `visibilidad`, `socio`,
`automatizacion`). `redes`, `videos` e `inventario` dejan de enviarse. No hay ids nuevos.

### `llms.txt` e `/index.md`

| Texto | Fuente |
| --- | --- |
| Presentación de `llms.txt`: `SynaptekAI es el sistema de reservas directas para hoteles y hospedajes del Perú: un asistente de reservas por WhatsApp, la página web propia del hotel y su presencia en Google. Más reservas directas, sin comisión por reserva y con la recepción siempre al mando: la confirmación y el cobro los hace el equipo del hotel. También hace páginas web, presencia en Google y asistentes virtuales para otros negocios (al final de este documento). El sitio es solo en español y todos los precios están en soles (S/).` | **Nuevo** (reemplaza a "SynaptekAI es una agencia de automatización…") |
| Portada en el índice de páginas: `el sistema para hoteles, el caso Due Hotel, cómo funciona, planes, preguntas frecuentes y páginas web para cualquier negocio.` | **Nuevo** |

### Sale del sitio

Oral Dent (caso, chat, Markdown, `llms.txt`, datos estructurados), los servicios
complementarios (portada, página, precios, chat y sus 4 archivos de video), la lista de
rubros y las 6 páginas `/servicios/…` (ahora 301).

## Fase 3 — SEO, IA, medición y limpieza

### Imagen para redes (`public/assets/og-image.jpg`) — aprobada el 22/12/2026 (decisión 7)

Reemplaza a la anterior, que decía "Automatización e inteligencia artificial para tu negocio"
y nombraba redes, inventario y boletas. Sin el nombre ni el logo de Due Hotel. Se genera con
`node scripts/generar-og-image.mjs` desde `scripts/og-image.html`.

| Texto | Fuente |
| --- | --- |
| Logo y `SynaptekAI` | Marca |
| `Para hoteles y hospedajes` | Brief (etiqueta del hero) |
| `Convierte cada consulta de WhatsApp en una reserva directa, a cualquier hora` | Brief (H1) |
| `Más reservas directas, sin comisión por reserva.` | Brief (bajada del hero, recortada) |
| `synaptekai.tech` · `IMPLEMENTACIÓN 100% REMOTA · PERÚ` | Reutilizado (`llms.txt`: "Implementación 100% remota, para negocios en todo el Perú."). Antes decía "AREQUIPA · PERÚ" |

### Metas y datos estructurados (no se ven en la página)

| Texto | Dónde | Fuente |
| --- | --- | --- |
| `SynaptekAI: convierte cada consulta de WhatsApp en una reserva directa. Para hoteles y hospedajes del Perú.` | Texto alternativo de la imagen para redes (`og:image:alt`) | **Nuevo** (antes: "SynaptekAI: automatización e inteligencia artificial para negocios en Perú") |
| `Sistema de reservas directas para hoteles y hospedajes` · `Para hoteles y hospedajes` · `Para otros negocios` | Nombres de los catálogos de servicios del negocio (JSON-LD) | **Nuevo** (antes: "Servicios principales") |
| `Hoteles y hospedajes` | Audiencia (`BusinessAudience`) de cada servicio para hoteles | Brief |
| `Reservas directas para hoteles y hospedajes` | `slogan` del negocio | Brief (lema del footer) |

Títulos, descripciones, canonical y Open Graph de cada página: los de las fases 1 y 2. Los
Markdown y `llms.txt` se generan de `src/data` (sus textos propios están en la Fase 2).

### Franja "Sitio de prueba"

Mismo texto. Ya no está en el HTML: la inserta un script solo fuera del dominio real, así que
en producción ni los lectores de texto ni los bots la leen. También se quitaron dos
comentarios HTML que mencionaban el sitio de prueba.

### Sin textos nuevos visibles

El hero, el chat y las tarjetas cambiaron por rendimiento sin cambiar lo que se ve: el aro del
chat es una imagen idéntica, el hero de móvil se dibuja fuera del hilo principal y las
tarjetas ya no llevan desenfoque de fondo (sobre fondos lisos no se notaba).

## Portada más corta y más fluida en el teléfono (diciembre de 2026) — pendiente de revisión

| Texto | Dónde | Fuente |
| --- | --- | --- |
| `Déjanos un comentario` | Footer, columna Contacto, en todas las páginas. Abre WhatsApp con `Comentario de un visitante de la web: ` (el mismo comienzo que armaba el formulario de comentarios) y lleva el ancla `#comentarios` | Tu mensaje del 22/12/2026 |

No hay otros textos nuevos. Lo que cambia es dónde y cómo se ve:

- **Sale de la portada:** el formulario de comentarios (queda el enlace de arriba) y el checklist con su popup, que pasan a `/otros-negocios` con los mismos textos, el mismo webhook, los mismos campos (`nombre`, `email`, `negocio`, `origen` = `seccion` o `modal`) y el mismo PDF. `/#recursos` lleva a `/otros-negocios#recursos`, y "Recursos" del footer también.
- **Solo en el teléfono (menos de 768 px):**
  - "El sistema": cada módulo con su título, la bajada de su página `/hoteles/…` (reutilizada, ver la Fase 2) y `Ver más →` (reutilizado), sin viñetas.
  - "Páginas web y tiendas online": lista compacta con nombre, precio y `Ver más →` de los 4 planes, "Renueva tu Página Web" (con `Oferta`) y "Rescate y migración de web y dominio" (`Desde S/350 · Pago único`), más la nota de mantenimiento. Todo reutilizado.
  - "El problema": cada tarjeta con su número y su título, sin el texto de abajo.
  - "Con y sin": las mismas 5 filas, cada una en dos renglones (sin / con) en vez de dos columnas.
  - Hero: la bajada a 16 px, para que el texto y los dos botones entren en la primera pantalla.
- En escritorio la portada no cambia.
- Medición: el enlace "Déjanos un comentario" registra `contacto_whatsapp` con un origen nuevo, `comentarios` (el formulario anterior no se medía).

## Descripciones más cortas y caso de la Fundación (29/12/2026) — pendiente de revisión

Fuente de todo: `docs/brief-ajustes-fundacion.md`. Los montos salen de `src/data/precios.ts`.

### Descripciones para Google y Bing (no se ven en la página)

| Página | Texto | Caracteres | Fuente |
| --- | --- | --- | --- |
| `/` (también redes, datos estructurados y `llms.txt`) | `Asistente de reservas por WhatsApp, página web y Google para hoteles y hospedajes del Perú. Más reservas directas, sin comisión por reserva.` | 140 | Brief |
| `/hoteles/asistente-whatsapp` | `Asistente de reservas en el mismo WhatsApp de tu hotel: cotiza con tus tarifas reales y avisa a recepción. Instalación desde S/800 · S/100/mes.` | 143 | Brief |
| `/hoteles/pagina-web` | `Página web para hoteles, rápida y pensada para el celular: habitaciones, tarifas, ubicación y reserva directa. S/900 – S/1,500, pago único.` | 139 | Brief |
| `/precios` | `Precios en soles: planes para hoteles y hospedajes, páginas web, visibilidad en Google y paquetes de automatización para otros negocios.` | 136 | Brief |
| `/otros-negocios` | `Páginas web y tiendas online a medida, visibilidad en Google e IA, soporte técnico y asistentes virtuales por WhatsApp para cualquier negocio.` | 142 | Brief |

En las páginas `/hoteles/…` la bajada visible no cambia (antes compartía texto con la
descripción). `/hoteles/google` y `/casos` quedan igual. La portada deja de decir
"Implementación 100% remota." en su descripción; sigue en `llms.txt` y en las preguntas
frecuentes.

### Caso: Fundación Juventud que Transforma

En `/casos` (grupo de otros negocios, después de Aquamatic, ancla `#fundacion`), en la sección
de páginas web de `/otros-negocios`, en `/casos.md`, `/otros-negocios.md` y `llms.txt`. No va
en la portada ni en las páginas `/hoteles/…`. Sin captura ni fotos.

| Texto | Fuente |
| --- | --- |
| `Fundación Juventud que Transforma` · chips `Página web` · `Fundación sin ánimo de lucro` · `Chigorodó, Colombia` | Brief |
| Problema, Solución y Resultado (`En línea desde octubre de 2026.`) | Brief, tal cual |
| `Ver fundajutrans.org →` (abre https://fundajutrans.org en otra pestaña) | Brief |
| `Otros negocios y organizaciones` (título del grupo en `/casos`; antes "Otros negocios") | Brief |

## Guías para hoteles (29/12/2026) — leídas y aprobadas por Arturo el 29/12/2026

El texto de cada guía está en `src/content/guias/` (los borradores de `docs/guias/` pasaron ahí,
con los cambios de `docs/revision-guias.md`). Aquí van solo los textos que no estaban en los
borradores o que cambiaron al comprobar las fuentes.

### Cambios que salieron de abrir las fuentes

| Guía | Antes | Ahora | Por qué |
| --- | --- | --- | --- |
| Reservas directas | `…y llevan al huésped a reservar en tu propio sitio` | `…y llevan al huésped a la página de reserva que hayas indicado` | Google solo dice que llevan a la página que indique quien los envía |
| Reservas directas | Revisar el `horario` de la ficha de Google (3 menciones) | `servicios` (2) y sin horario en la lista de 10 puntos | Google: los hoteles no pueden editar su horario de apertura |
| WhatsApp de noche | `fuera del horario comercial` | `fuera del horario comercial (si lo definiste en tu perfil)` | Ayuda de WhatsApp |
| WhatsApp de noche | Etiquetas | Con enlace y `en algunas versiones ahora se llaman listas` | Aviso en la propia página de WhatsApp |
| WhatsApp de noche | Pasar el número a Business | Con enlace y `No se puede usar el mismo número en las dos aplicaciones a la vez.` | Ayuda de WhatsApp |
| Página web | Nota del Indecopi en gob.pe | Página del Indecopi en consumidor.gob.pe | La de gob.pe no abre; la otra confirma que la herramienta es gratuita |
| Reservas directas | `casi todos los hoteles venden ahí` | `muchos hoteles venden ahí` | No hay un dato que lo respalde |
| Reservas directas | `no paga comisión por reserva` | `no paga comisión a una plataforma` | Algunos motores de reservas también cobran |
| Reseñas | `descarga el código QR` | `…(el QR se genera desde una computadora)` | Ayuda de Perfil de Empresa |

### Textos nuevos

| Texto | Dónde |
| --- | --- |
| `Guías` | Footer (columna Enlaces), migas y rótulo de `/guias` |
| `Guías para hoteles` · `Pasos concretos, mensajes para copiar y listas de revisión que puedes usar hoy en tu hotel.` · `Leer la guía →` | `/guias` |
| `Guías para hoteles y hospedajes \| SynaptekAI` · `Guías prácticas para hoteles del Perú: atender WhatsApp de noche, conseguir reservas directas, la página web del hotel y las reseñas en Google.` | `/guias`, título y descripción para Google |
| `Guía para hoteles` · `Por Arturo Ramos, fundador de SynaptekAI` · `Publicado el` · `Actualizado el` · `En esta guía` · `Sigue leyendo` · `Fuentes` · `Consultadas el` | Cada guía |
| `WhatsApp de noche` · `Reservas directas` · `Página web` · `Reseñas en Google` | Migas de cada guía |
| `Guía relacionada:` | Páginas `/hoteles/…`, bajo las preguntas frecuentes |
| `Copiar` · `Copiado` · `No se pudo copiar. El mensaje quedó seleccionado.` (solo lector de pantalla) | Botón de cada mensaje para copiar, en las guías de WhatsApp y de reseñas |
| `¿Quieres más reservas directas en tu hotel?` · `…Escríbenos y vemos por dónde empezar.` | Cierre de Reservas directas (el enlace a los planes está en "Sigue leyendo") |
| `¿Ya tienes tu lista?` | Título del cierre de Página web |
| `¿Quieres ordenar la ficha de Google de tu hotel?` | Título del cierre de Reseñas |
| `Hola, leí la guía sobre el WhatsApp de noche y quiero más información para mi hotel` (y las otras tres, con su tema) | Mensaje de WhatsApp del cierre |
