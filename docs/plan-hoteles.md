# Plan: reposicionamiento para hoteles (Fase 0)

Fecha: 13/12/2026. Rama: `astro`.

> **Aprobado el 13/12/2026** con un cambio (la oferta de páginas web se queda en la
> portada, en versión compacta, y el menú pasa a "Soluciones ▾" con dos grupos) y las
> 7 decisiones de la sección 8. Este documento ya los incorpora.

## Punto de partida

- `git status`: limpio, sin cambios sin commit.
- `git fetch`: `astro`, `main`, `origin/astro` y `origin/main` están en el mismo commit
  (`85a0e38`). `astro` no está detrás de `main`: no hay que ponerla al día.

---

## 1. Mapa de la portada actual

| Sección actual (ancla) | Destino |
|---|---|
| Cabecera | **Se reescribe** el menú (Fase 2): **Soluciones ▾** · Caso de éxito · Precios · Cómo funciona · Contacto · WhatsApp. El desplegable tiene dos grupos: "Para hoteles" (Asistente de reservas · Página web del hotel · Google) y "Para cualquier negocio" (Páginas web y tiendas online → `/otros-negocios#paginas-web` · Otros servicios → `/otros-negocios`). "Recursos" sale del menú; su sección y su ancla se quedan. |
| Hero (`#inicio`) | **Se reescribe** con los textos del brief. El diagrama (`flow.ts`) cambia sus 5 rótulos. El primer botón pasa a ser un enlace a `/casos#due-hotel` (o "Pruébalo tú mismo" si `DEMO_WHATSAPP` no es null). |
| Servicios: 6 tarjetas y la línea de complementarios (`#servicios`) | **Se elimina.** En su lugar va "El problema" (nueva) y "El sistema" (nueva, con 3 módulos). **El ancla `#servicios` pasa a "El sistema"** para que no se rompa. |
| Cómo funciona (`#como-funciona`) | **Se reescribe**: título y 4 pasos nuevos. Misma animación. |
| Casos de éxito: Due Hotel, Aquamatic, Oral Dent, testimonio y llamado (`#casos`) | **Se reescribe** como "Caso Due Hotel" destacado (texto de la Fase 1, enlace a `/casos#due-hotel`). Aquamatic **se muda** a `/otros-negocios` (y sigue en `/casos`). Oral Dent **se elimina de todo el sitio**. El testimonio sigue con su constante (`null`, no dibuja nada). Ancla `#casos` se conserva. |
| — | **Nueva:** "Con y sin" (tabla de dos columnas, sin cifras). |
| Diseño de páginas web: 4 planes y "Renueva" (`#diseno-web`) | **Se queda, compacta**, justo después de "Planes para hoteles", con el ancla `#diseno-web`: "Páginas web y tiendas online para cualquier negocio", los 4 planes, el banner "Renueva tu Página Web", el rescate y migración de web y dominio, y al final "Ver todos los servicios para otros negocios →" a `/otros-negocios`. Reemplaza a la línea "¿Tienes otro tipo de negocio?…". El detalle completo sigue en `/otros-negocios` y `/precios`. |
| Paquetes: rubros, 2 paquetes, comparativa, Más servicios, Complementarios (`#paquetes`) | Rubros **se elimina**. Paquetes, comparativa y Más servicios **se mudan** a `/otros-negocios`. Complementarios **se elimina del sitio**. En su lugar va "Planes para hoteles", con **el ancla `#paquetes`**. |
| — | **Nueva:** Preguntas frecuentes (con FAQPage en JSON-LD). |
| Recursos / checklist (`#recursos`) y popup | **Se quedan igual** (después de las preguntas). |
| Contacto (`#contacto`) | **Se reescribe**: título nuevo y campos Nombre, Hotel u hospedaje, Ciudad, "¿Qué te gustaría mejorar?". Sigue abriendo WhatsApp. |
| Comentarios (`#comentarios`) | **Se queda igual.** |
| Footer | **Se reescribe**: eslogan "Reservas directas para hoteles y hospedajes"; columnas Hoteles, Otros negocios, Enlaces, Contacto, Legal. Facebook e Instagram pasan a la columna Contacto (hoy tienen columna propia). |
| Chat | **Se reescribe la lista** (ver sección 4). |

Orden nuevo de la portada: Hero · El problema · El sistema (`#servicios`) · Caso Due Hotel
(`#casos`) · Con y sin · Cómo funciona (`#como-funciona`) · Planes (`#paquetes`) · Páginas
web para cualquier negocio (`#diseno-web`) · Preguntas frecuentes · Recursos (`#recursos`) ·
Contacto (`#contacto`) · Comentarios (`#comentarios`). Todas las anclas de la portada
anterior siguen existiendo.

## 2. Mapa de las páginas

| Página actual | Destino |
|---|---|
| `/servicios/asistentes-whatsapp` | **301** a `/hoteles/asistente-whatsapp` |
| `/servicios/paginas-web` | **301** a `/otros-negocios#paginas-web` |
| `/servicios/visibilidad-google-ia` | **301** a `/otros-negocios#visibilidad-google` |
| `/servicios/socio-tecnologico` | **301** a `/otros-negocios#socio-tecnologico` |
| `/servicios/automatizacion` | **301** a `/otros-negocios#automatizacion` |
| `/servicios/complementarios` | **301** a `/otros-negocios` (el contenido se elimina) |
| `/casos` | **Se reescribe**: "Hoteles" (Due Hotel, texto nuevo) y "Otros negocios" (Aquamatic). Sin Oral Dent. Anclas `#due-hotel` y `#aquamatic` se conservan. |
| `/precios` | **Se reescribe**: "Hoteles" (PRECIOS_HOTEL y sus notas) y "Otros negocios" (web, Visibilidad, Socio Tecnológico, paquetes generales). Sin complementarios. |
| `/privacidad`, `/terminos` | **Se quedan** (texto legal intacto). |
| `/gracias`, `/gracias.html` | **Se queda** (texto del checklist igual). |
| `/bot`, `/bot.html` | **Se queda.** |
| 404 | **Se queda**; sus enlaces cambian solos (salen de `sitio.ts`). |
| — | **Nuevas:** `/hoteles/asistente-whatsapp`, `/hoteles/pagina-web`, `/hoteles/google` (plantilla de servicio actual) y `/otros-negocios`, cada una con su `.md`. |

`/otros-negocios` lleva estas anclas: `#paginas-web` (4 planes + Renueva),
`#visibilidad-google`, `#socio-tecnologico`, `#automatizacion` (paquetes Asistente Virtual y
Crecimiento 360° sin la viñeta de publicación en redes, con su comparativa sin esa fila) y
`#aquamatic` (caso completo).

La plantilla `src/pages/servicios/[slug].astro` se muda a `src/pages/hoteles/[slug].astro`.
Ya no queda ninguna página bajo `/servicios/`.

## 3. Redirecciones 301 (nginx)

Cada origen con sus variantes `.html`, `.md` y con barra final, en un solo salto:

| Desde | Hacia |
|---|---|
| `/servicios/asistentes-whatsapp` · `.html` · `/` | `/hoteles/asistente-whatsapp` |
| `/servicios/asistentes-whatsapp.md` | `/hoteles/asistente-whatsapp.md` |
| `/servicios/paginas-web` · `.html` · `/` | `/otros-negocios#paginas-web` |
| `/servicios/visibilidad-google-ia` · `.html` · `/` | `/otros-negocios#visibilidad-google` |
| `/servicios/socio-tecnologico` · `.html` · `/` | `/otros-negocios#socio-tecnologico` |
| `/servicios/automatizacion` · `.html` · `/` | `/otros-negocios#automatizacion` |
| `/servicios/complementarios` · `.html` · `/` | `/otros-negocios` |
| Los cinco `.md` de arriba (paginas-web … complementarios) | `/otros-negocios.md` (un `.md` no lleva ancla) |

Cómo: bloques `location` con `return 301` (sin `add_header` dentro, para no anular las
cabeceras del `server`). Con `absolute_redirect off` la cabecera `Location` sale relativa,
como hoy. Además, el mapa `$pagina_md` suma `/hoteles/…` y `/otros-negocios` para la
negociación de Markdown, y deja de nombrar `/servicios/`.

`verificar.js` comprobará cada 301 (código, destino y que sea un solo salto).

## 4. Chat: qué pasa con los id

Hoy el webhook recibe uno de 8 valores en `servicioElegido`. Propuesta **sin id nuevos**:

| Chip | id enviado |
|---|---|
| Asistente de reservas | `asistentes` |
| Página web del hotel | `web` |
| Google para hoteles | `visibilidad` |
| Otro tipo de negocio → abre una segunda lista: | (este chip no elige servicio) |
| · Páginas web a medida | `web` |
| · Visibilidad en Google e IA | `visibilidad` |
| · Socio Tecnológico | `socio` |
| · Asistente virtual y automatización | `automatizacion` |

- `redes`, `videos` e `inventario` **dejan de enviarse** (los complementarios salen de la
  lista). n8n no recibe ningún valor que no conozca.
- `web` y `visibilidad` pueden venir de un hotel o de otro negocio. El webhook ya recibe
  el texto de cada mensaje (`mensajes`, que incluye el chip pulsado) y la página
  (`paginaOrigen`), así que se distinguen sin tocar el formato.
- Hace falta un cambio chico en `src/scripts/chat.js`: un chip que abre una segunda lista
  en vez de responder. El cuerpo del envío no cambia.
- Las palabras clave del texto libre se ordenan con hoteles primero (`hotel`,
  `hospedaje`, `reserva`, `huésped` → `asistentes`).
- **No pude revisar el workflow `Chat Widget - Conversaciones`**: no tiene habilitado el
  acceso por MCP. Conviene que confirmes que no reacciona de forma especial a `redes`,
  `videos` o `inventario`, y que no supone que `web` es siempre "negocio general".

## 5. Archivos de `src/data`

| Archivo | Cambio |
|---|---|
| `precios.ts` | **Se suma** `hotel` (asistenteReservas, reservasDirectas, webHotel, googleHotel), con montos propios iguales a los de hoy (decisión 1). **Se quita** `complementarios` (Fase 2). Lo demás, igual. |
| `banderas.ts` (nuevo) | `RESENA_GOOGLE_EN_PRODUCCION`, `COMO_NOS_CONOCISTE_EN_PRODUCCION`, `DEMO_WHATSAPP`, `METRICAS_DUE_HOTEL`. Un solo lugar para revisar antes de producción. |
| `hoteles.ts` (nuevo) | El problema (4 tarjetas), los 3 módulos, la tabla "Con y sin", los 4 planes con sus notas y las preguntas frecuentes. Las viñetas que dependen de una bandera se filtran aquí. |
| `testimonio.ts` | **Sin cambios** (la constante se queda igual). |
| `negocio.ts` | `titulo`, `descripcion` y `lema` (eslogan del footer). |
| `textos.ts` | Hero, títulos de sección, formulario de contacto, footer. Se quitan las claves de rubros, Diseño Web, Más servicios y complementarios que ya no use nadie. |
| `textosPaginas.ts` | `/casos`, `/precios`, `/otros-negocios`, Markdown y presentación de `llms.txt`. |
| `casos.ts` | Due Hotel: chips, solución nueva, línea "Cliente desde agosto de 2026…" y cifras de `METRICAS_DUE_HOTEL`. Campo `grupo` (hoteles / otros). **Se quita Oral Dent** (y su id del tipo `CasoId`). |
| `chat.ts` | Lista, saludo, subtítulo y palabras clave (sección 4). |
| `sitio.ts` | Menú, columnas del footer y sitemap. |
| `flow.ts` | Rótulos del diagrama del hero. |
| `pasos.ts` | Títulos y textos de los 4 pasos (`semanaDePrueba` se queda tal cual). |
| `paginasServicio.ts` | Pasa a tener las 3 páginas de hotel (`/hoteles/…`). |
| `paquetes.ts` | Se quita la viñeta "Publicación automática en Facebook e Instagram" de Crecimiento 360° y su fila de la comparativa. |
| `paginaPrecios.ts` | Grupos nuevos: Hoteles primero, Otros negocios después, sin complementarios. |
| `servicios.ts` | Se reduce a los servicios de `/otros-negocios` (sin las 6 tarjetas de la portada ni "En uso en: … Oral Dent"). |
| `masServicios.ts`, `planesWeb.ts` | Sin cambios de texto ni de precio (se muestran en la portada compacta y en `/otros-negocios`). `masServicios.ts` suma `rescateWeb`, con los textos ya publicados del rescate y migración. |
| `complementarios.ts`, `rubros.ts` | **Se eliminan.** |

Fuera de `src/data`: componentes nuevos de la portada, `Hero`, `Contacto`,
`formulario-contacto.ts`, `Cabecera`, `Pie`, `Base.astro` (franja y JSON-LD), las páginas,
`markdown.ts`, `datosEstructurados.ts`, `chat.js`, `nginx.conf`, `verificar.js`,
`lighthouse.js`, los estilos, `CLAUDE.md` y `docs/textos-nuevos.md`.

## 6. Medición (GA4)

- El evento `contacto_whatsapp` y sus parámetros `origen` y `pagina` no cambian.
- Orígenes nuevos: `hero-hotel`, `caso-due`, `modulo-asistente`, `modulo-web`,
  `modulo-google`, `plan-asistente`, `plan-reservas-directas`, `plan-web`, `plan-google`,
  `faq`, `contacto-hotel`, `otros-negocios`. Se aplican desde la Fase 1, no recién en la 3.
- Se conservan `header`, `footer`, `flotante`, `casos`, `precios`, `privacidad`,
  `terminos`, `gracias-checklist`, y en `/otros-negocios` los de sus tarjetas
  (`diseno-web`, `renueva-web`, `visibilidad`, `socio-tecnologico`, `paquete-asistente`,
  `paquete-360`).
- Dejan de existir: `hero`, `caso`, `contacto`, `redes`, `videos`, `inventario` y los
  `servicio-*`. En los informes de GA4 la serie de esos orígenes se corta en la fecha de
  publicación.

## 7. Franja "Sitio de prueba" (bug)

Hoy el `<div class="franja-prueba">` está en el HTML de todas las páginas y se oculta con
CSS en producción. Propuesta: quitarlo del HTML y que lo inserte un script en línea al
comienzo de `<body>`, solo si el dominio no es de producción. Corre antes de que se dibuje
el resto de la página, así que no mueve nada (CLS 0). En producción el texto queda solo
dentro de un `<script>`, que los lectores de texto y los extractores no muestran como
contenido. `verificar.js` comprobará que el texto visible de producción no lo contiene.

---

## 8. Decisiones (resueltas el 13/12/2026)

1. **PRECIOS_HOTEL:** `precios.hotel` propio, con los mismos montos de hoy. Ningún precio cambia.
2. **Chat:** aprobado sin id nuevos (sección 4). El workflow de n8n lo revisa Angel; no frena la Fase 1.
3. **`/#diseno-web`:** resuelto con el cambio aprobado: la sección sigue en la portada, compacta.
4. **Duraciones de "Cómo funciona":** se conservan (Día 1, Días 2-3, Días 4-5, Desde el día 6).
5. **Videos:** se borran los 4 archivos de `/assets/videos/` y todo el código que los carga
   (Fase 2, junto con los complementarios). Quedan en el historial de git. La regla "todo
   `/assets/` responde 200" de `CLAUDE.md` se ajusta a los archivos en uso.
6. **Conversación de ejemplo:** aprobada, con tres condiciones: el hotel se llama "Hotel
   Ejemplo"; los montos no coinciden con las tarifas de Due Hotel; la conversación termina
   con el asistente registrando la solicitud y diciendo que recepción confirma la
   disponibilidad. Nunca confirma ni cobra. Montos ficticios en un archivo propio, con la
   etiqueta "Ejemplo" visible.
7. **Imagen para redes:** se genera en la Fase 3 para aprobación. Sin el nombre ni el logo
   de Due Hotel (la autorización del caso es solo para la web).

Riesgos 1 y 6 (abajo): de acuerdo con bajar el tamaño del H1 sin cambiar el texto y volver
a medir la fuente de respaldo (CLS ≤ 0,05), y con buscar palabras completas.

## 9. Riesgos

1. **Titular del hero mucho más largo.** "Convierte cada consulta de WhatsApp en una
   reserva directa, a cualquier hora" tiene unas tres veces el largo del actual. A 60 px
   ocupa 4–5 renglones en escritorio y más en móvil: hay que bajar el tamaño. Y la cara
   de respaldo del titular (`--fuente-titular`) está ajustada al texto de hoy: hay que
   volver a medir con `scripts/fuentes-respaldo.js`, o el CLS puede subir.
2. **Diagrama del hero:** "Huésped escribe por WhatsApp" y "Cotiza con tus tarifas" son
   más largos que los rótulos actuales y el lienzo mide 460×300. Puede que haya que
   partir rótulos en dos líneas o mover nodos. Lo reviso en los 4 anchos.
3. **Menú en una fila:** "Soluciones para hoteles" es más largo que "Servicios", aunque se
   van "Recursos" y "Casos de éxito" pasa a "Caso de éxito". Hay que volver a medir entre
   1024 y 1239 px.
4. **Portada más larga y Lighthouse.** Se suman 5 secciones. La carga inicial debe seguir
   bajo 200 kB y el rendimiento ≥ 95. Las secciones nuevas serán HTML y CSS, sin JavaScript
   nuevo salvo el del chat.
5. **"Responde en segundos" y "Respuesta en segundos"** (hero y "Con y sin") son una
   promesa de tiempo. Vienen del brief y no dan una cifra, así que no chocan con la
   prohibición de "tiempos concretos"; lo anoto en `textos-nuevos.md` para que lo
   confirmes.
6. **Grep de palabras prohibidas.** "lujo" aparece dentro de "flujo" (está en los
   Términos y en el chat): el grep va con límites de palabra. Y como `\b` no funciona
   junto a letras acentuadas, "Óptica" se busca sin `\b`. "Cobra" y "confirma la reserva"
   se buscan con el grep y además se leen a mano, porque dependen de quién es el sujeto.
7. **Mismos precios, dos nombres.** En `/precios`, "Asistente de reservas" (S/800 ·
   S/100/mes) y "Asistente Virtual" (S/800 · S/100/mes) estarán en la misma página. Puede
   confundir; lo mitiga que vayan en grupos separados ("Hoteles" / "Otros negocios").
8. **El checklist sigue hablando de "tu negocio"** ("5 señales de que tu negocio necesita
   automatización"). El brief pide dejarlo igual porque depende de n8n y del PDF. Queda
   como pendiente para después.
9. **JSON-LD:** `audience` no es una propiedad válida de `ProfessionalService` en
   schema.org. La audiencia "Hoteles y hospedajes" va en cada `Service` del catálogo del
   negocio y en las páginas de módulo, y `areaServed` Perú en ambos.
10. **Google ya indexó `/servicios/…`.** Las 301 conservan la mayor parte de lo ganado,
    pero las páginas de `/otros-negocios` llegan a una página con varios servicios, no a
    una propia. Es esperable perder algo de posición en esas búsquedas. Después de
    publicar: enviar el sitemap nuevo e inspeccionar las URLs nuevas en Search Console.
11. **Series de GA4 por origen** se cortan en la fecha de publicación (sección 6).
12. **`verificar.js` tiene mucho escrito para el sitio actual** (6 servicios, Oral Dent,
    videos diferidos de complementarios, menú con 6 enlaces). Se reescribe en paralelo
    a cada fase, para que siga siendo la red de seguridad y no se apague nada en silencio.
    La prueba de "videos diferidos" desaparece porque ya no habrá videos.
13. **Textos del caso Due Hotel:** la solución nueva reemplaza en todo el sitio a la
    aprobada antes (que nombraba el Google Sheet y la pausa de Sofía). El brief dice que
    la nueva está aprobada por el cliente; la anoto así en `textos-nuevos.md`, con la
    fecha y la fuente.

## 10. Orden de trabajo

- **Fase 1:** datos (`precios.ts`, `banderas.ts`, `hoteles.ts`, `casos.ts`…), secciones
  nuevas de la portada, hero, contacto, `index.md`, `verificar.js` al día con la portada.
  Capturas antes/después en `.work/comparacion-hoteles/` (375, 768, 1280, 1440).
  Commit local. **Me detengo.**
- **Fase 2:** páginas `/hoteles/…`, `/otros-negocios`, `/casos`, `/precios`, 301 en nginx,
  menú "Soluciones ▾", footer, chat, fuera Oral Dent, complementarios y videos. Commit
  local y sigo.
- **Fase 3:** metas, JSON-LD, Markdown, `llms.txt`, sitemap, orígenes de GA4, franja,
  verificación completa, Lighthouse, `textos-nuevos.md`, `CLAUDE.md`. Commit local.
  **Me detengo.**
- **Fases 4 y 5:** push y Deploy solo con tu aprobación, como dice el brief.
