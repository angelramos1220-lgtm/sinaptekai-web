# SynaptekAI — sitio web (sinaptekai-web)

Sitio de SynaptekAI: https://synaptekai.tech. Solo en español, precios solo en soles.
Desde diciembre de 2026 vende **el sistema de reservas directas para hoteles y hospedajes del
Perú** (asistente de reservas por WhatsApp, web del hotel y Google); lo demás (páginas web,
Visibilidad, Socio Tecnológico, paquetes) vive en `/otros-negocios`. Brief, plan y decisiones:
`docs/brief-hoteles.md` y `docs/plan-hoteles.md`.
Este archivo existe para que una sesión nueva no arranque de cero. No contiene
contraseñas, tokens ni URLs de webhooks, y no debe contenerlos.

> **Estado:** el sitio es el proyecto Astro de este repo. La migración desde el bundle de
> Claude Design terminó el 04/10/2026; el sitio anterior queda en la etiqueta `pre-astro`.

## Contexto del proyecto

- **Repo:** github.com/angelramos1220-lgtm/sinaptekai-web. El repo es la única fuente de verdad.
- **Despliegue: manual, en Easypanel** (proyecto "synaptekai"). **Un push no publica nada**:
  el sitio cambia solo cuando alguien toca "Deploy" en el servicio. Cada despliegue tarda
  unos segundos en lanzarse; el build corre en un VPS de 2 vCPU compartido con n8n y los
  bots de clientes, así que el build tiene que ser liviano (ver "Build").
  - `sitio-web`: el sitio real, synaptekai.tech. Despliega la rama `main`.
  - `sitio-web-nuevo`: el entorno de prueba permanente, nuevo.synaptekai.tech. Despliega
    la rama `astro`. Va siempre en modo de prueba (ver más abajo).
- **Tecnología:** Astro 5.18, 100 % estático, sin frameworks de interfaz. nginx sirve el
  resultado. El comportamiento es JavaScript/TypeScript a mano en `src/scripts/`.
- **Estilo:** tema oscuro, acentos índigo/violeta y teal, tipografías Manrope (texto) y
  Space Grotesk (títulos de bloques), autoalojadas en `src/assets/fonts/`.

## Flujo de trabajo

Ningún cambio va directo a `main`. Siempre pasa primero por el entorno de prueba:

1. **El cambio se hace en una rama.** La rama de revisión es `astro`, la que despliega el
   entorno de prueba. Un cambio hecho en otra rama se fusiona antes en `astro`.
2. **Se verifica en local:** `npm run check`, Docker y `node scripts/verificar.js`.
3. **Commit y push de la rama**, con aprobación.
4. **Deploy en `sitio-web-nuevo`.** Lo toca Angel: hay que pedírselo y esperar su
   confirmación. Después se revisa en https://nuevo.synaptekai.tech
   (`node scripts/verificar.js --base https://nuevo.synaptekai.tech`).
5. **Con su aprobación, fusión en `main` y push.**
6. **Deploy en `sitio-web`.** Igual: pedírselo, esperar su confirmación y verificar en
   https://synaptekai.tech (`node scripts/verificar.js --base https://synaptekai.tech`).

Después de cada push hay que decir en qué servicio tocar "Deploy" y **esperar la
confirmación antes de verificar**: un push no publica nada.

Vuelta atrás de una publicación: `git revert` del commit que se fusionó en `main`
(`git revert -m 1 <hash>` si fue un commit de fusión), push y Deploy en `sitio-web`.

## Lo que no se puede romper

Verificarlo en cada cambio (`node scripts/verificar.js` revisa casi todo):

- **Checklist:** el formulario (sección Recursos y popup, en `/otros-negocios` desde
  diciembre de 2026) hace POST JSON a un webhook de
  n8n con los campos `nombre`, `email`, `negocio`, `origen` (`seccion` o `modal`) y
  después lleva a `/gracias.html`. El workflow envía por correo
  `/assets/checklist-automatizacion.pdf`. **No cambiar el webhook, los nombres de los
  campos, la ruta del PDF ni la URL de la página de gracias.**
- **Chat:** envía un resumen de la conversación a otro webhook, una sola vez por carga de
  página. No cambiar el cuerpo ni los valores de `servicioElegido`: hoy se envían 5
  (`asistentes`, `web`, `visibilidad`, `socio`, `automatizacion`); `redes`, `videos` e
  `inventario` dejaron de enviarse en diciembre de 2026. **Un id nuevo hay que avisarlo antes**
  (el workflow de n8n los recibe). La lista empieza por hoteles; "Otro tipo de negocio" abre
  la segunda (`src/data/chat.ts`).
- **La página no llama a n8n al cargar.** Solo el formulario al enviarse y el chat al cerrarse.
- **Formulario de Contacto** (portada) y enlace **"Déjanos un comentario"** (footer, ancla
  `#comentarios`): no envían nada a un servidor; abren WhatsApp con el mensaje prellenado.
- **Popup "Antes de irte, llévate esto":** aparece al 70 % del scroll de `/otros-negocios`,
  una vez por navegador. `/#recursos` lleva a `/otros-negocios#recursos` (script en
  línea de `Base.astro`).
- **Claves del navegador** (se conservan las del sitio anterior): `synaptekai-lead-modal-shown`,
  `synaptekai-chat-launcher-pos`, `synaptekai-chat-greeted-session`, `synaptekai-chat-opened-session`.
- **URLs que deben responder 200, sin redirección:** `/privacidad` y `/terminos`
  (registradas en la pantalla de consentimiento OAuth de Google), sus variantes `.html`,
  `/gracias` y `/gracias.html`, `/bot` y `/bot.html` (el bot de prospección se identifica
  con `/bot`), `/index.md`, `/llms.txt`, `/robots.txt`, `/sitemap.xml` y los archivos en uso
  de `/assets/` (los 4 videos de los complementarios se borraron en diciembre de 2026).
- **Redirecciones 301** (nginx): las 6 páginas `/servicios/…`, con sus `.html`, barra final
  y `.md`, van en un solo salto a `/hoteles/asistente-whatsapp` o a `/otros-negocios#…`.
- **Google Analytics 4** (`G-Q01K6J04NG`) y el evento `contacto_whatsapp` en todos los
  enlaces a WhatsApp (ver "Medición").
- **Anclas de la portada:** `/#servicios`, `/#como-funciona`, `/#casos`, `/#diseno-web`,
  `/#paquetes`, `/#contacto`, `/#comentarios` (el enlace del footer) y `/#recursos` (lleva a
  `/otros-negocios#recursos`). Y de `/otros-negocios`:
  `#paginas-web`, `#visibilidad-google`, `#socio-tecnologico`, `#automatizacion`, `#aquamatic`
  (son destino de las 301) y `#recursos`.
- **Testimonio:** `src/data/testimonio.ts` está en `null` y no se dibuja nada. Nunca inventar uno.

## Reglas de trabajo

- **No hacer commit ni push sin aprobación**, y nunca commit directo en `main` (ver "Flujo
  de trabajo"). Al terminar un cambio: levantarlo en localhost y esperar la revisión.
- **No inventar datos, cifras, clientes, funciones ni promesas.** Todo texto que no exista
  ya en el sitio se lista en `docs/textos-nuevos.md`, en una sección nueva al final, hasta
  que Angel lo revise.
- **Los textos de los casos (Due Hotel, Aquamatic, Fundación Juventud que Transforma) se
  copian exactos.** Están aprobados solo para este sitio web: no se resumen, no se reescriben
  y no se usan en piezas para redes sociales (tampoco en la imagen para redes).
- **Fundación Juventud que Transforma** (autorizó su representante legal el 29/12/2026):
  nombre y enlace a fundajutrans.org, **sin captura ni fotos** (en su sitio hay niños y las
  autorizaciones de imagen están pendientes), sin decir que paga ni cuánto y sin cifras de
  impacto. Va en `/casos` y en la sección de páginas web de `/otros-negocios`; **nunca en la
  portada ni en las páginas `/hoteles/…`**.
- **Cualquier cifra nueva de Due Hotel necesita el visto bueno del cliente antes de llegar a
  producción.** Las cifras van en `METRICAS_DUE_HOTEL` (`src/data/banderas.ts`); con `null`
  el caso sale sin cifras. "En segundos" (tiempo de respuesta) solo vuelve si esas cifras lo
  confirman.
- Prohibido en todo el sitio: "hostal", "boutique", "lujo" (como palabra; "flujo" sí),
  porcentajes de comisión de Booking o Airbnb, "primeros lugares en Google", tiempos de
  respuesta concretos y "confirma la reserva" o "cobra" referido al asistente (en Due Hotel
  la confirmación y el cobro los hace recepción). No se ataca a Booking ni a Airbnb.
- El asistente del producto se llama "tu asistente de reservas". "Sofía" es el de Due Hotel
  y solo aparece en su caso.
- Como casos solo se nombran los tres vigentes (Due Hotel, Aquamatic y la Fundación).
  Ningún cliente anterior (Oral Dent incluido) se menciona en el sitio ni en sus archivos.
- **Descripciones para buscadores** (`seo.descripcion`, `seoDescripcion`, `negocio.descripcion`):
  entre 110 y 155 caracteres. Bing marca las más largas; `verificar.js` falla si una página
  del sitemap pasa de 160.
- Solo español. Precios solo en soles, y **solo en `src/data/precios.ts`**.
- Verificar cada cambio en **375, 768, 1280 y 1440 px**.
- No tocar, borrar ni subir las copias locales `.gstack/`, `Pagina WEB/`,
  `SynaptekAI landing page/` y `SynaptekAI landing page.zip` (están en `.gitignore`).
- **Nunca usar `docker container prune`** (ni `docker system prune`): borra todos los
  contenedores detenidos de la máquina. Para reiniciar un contenedor: `docker rm -f <nombre>`.
- Las páginas internas usan los componentes y los tokens de `src/styles/componentes.css`,
  no estilos en línea. La portada conserva estilos en línea porque se portó con paridad
  exacta del sitio anterior.
- El margen lateral de todas las secciones, de la cabecera y del footer es el token
  `--margen-lateral` (`src/styles/global.css`): 48 px, y 20 px por debajo de 768 px.
  No escribir ese margen a mano en una sección nueva.

## Dónde vive cada cosa

```
src/
  data/          TODO el contenido (menos las guías). Aquí se cambia un texto, un precio o un servicio.
  content/guias/ Las guías para hoteles, una por archivo Markdown (ver "Guías").
  pages/         Una página por archivo. Los .md.ts, llms.txt.ts y sitemap.xml.ts generan texto.
  layouts/       Base.astro (<head>, medición, modo de prueba) y Pagina.astro (cabecera + pie + chat).
  components/    Secciones de la portada, tarjetas compartidas (tarjetas/) y piezas de página interna (pagina/).
  scripts/       Comportamiento: menú, chat, checklist y popup, hero, medición, anclas…
  styles/        global.css (portada y base), componentes.css (tokens y páginas internas), chat.css, legal.css.
  lib/           formato.ts (soles), whatsapp.ts (enlaces), markdown.ts, datosEstructurados.ts, rutas.ts.
  legal/         Texto de Privacidad y Términos, tal cual (HTML). No reescribir.
  assets/        Fuentes y logo (Astro les pone un hash en el nombre).
public/          Se publica tal cual: assets/ (PDF, favicons, og-image), bot.html, robots.txt, robots-prueba.txt.
nginx.conf       Servidor: URLs sin extensión, Markdown por negociación, caché, 404, modo de prueba, www.
Dockerfile       Build con Node y sitio final con nginx.
docs/            textos-nuevos.md (textos y su fuente), brief-hoteles.md y plan-hoteles.md.
scripts/         verificar.js, lighthouse.js, fuentes-respaldo.js y los generadores de imágenes (ver "Verificación").
```

| Qué | Archivo en `src/data/` |
|---|---|
| **Todos los montos** | `precios.ts` (única fuente; `src/lib/formato.ts` los escribe como "S/800"). `hotel` = PRECIOS_HOTEL |
| **Banderas** (lo que depende de que algo exista de verdad) | `banderas.ts`: `RESENA_GOOGLE_EN_PRODUCCION`, `COMO_NOS_CONOCISTE_EN_PRODUCCION`, `DEMO_WHATSAPP`, `METRICAS_DUE_HOTEL`. Con `false`/`null` lo que depende no se dibuja en ninguna parte. **Revisarlo antes de cada paso a producción** |
| La oferta para hoteles: el problema, los 3 módulos, "Con y sin", planes y preguntas | `hoteles.ts` |
| Conversación de ejemplo (hotel ficticio, montos inventados) | `conversacionEjemplo.ts` |
| Nombre, correo, WhatsApp, redes, GA4, dominios, webhooks, claves del navegador | `negocio.ts` |
| Textos de la portada (hero, títulos de sección, botones, formularios, footer) | `textos.ts` |
| Textos de las páginas internas, de la 404, de gracias y de las versiones Markdown | `textosPaginas.ts` |
| Servicios para otros negocios (nombres, frases y ancla en `/otros-negocios`) | `servicios.ts` |
| Páginas de los módulos (`/hoteles/…`): título, bajada, SEO, qué incluye, planes, caso, preguntas | `paginasServicio.ts` |
| Casos de éxito (con su `grupo`: hoteles u otros) | `casos.ts` |
| Testimonio | `testimonio.ts` |
| Paquetes y su comparativa | `paquetes.ts` |
| Más servicios (Visibilidad, Socio Tecnológico) y el rescate de web | `masServicios.ts` |
| Planes de Diseño Web y "Renueva tu Página Web" | `planesWeb.ts` |
| Grupos, filas y notas de `/precios` | `paginaPrecios.ts` |
| Pasos de "Cómo funciona" | `pasos.ts` |
| Diagrama animado del hero | `flow.ts` |
| Chat: servicios, palabras clave y textos | `chat.ts` |
| Menú, footer y sitemap | `sitio.ts` |

Un cambio en `src/data` llega solo a todo lo que lo usa: la portada, las páginas internas,
los datos estructurados, las versiones Markdown, `llms.txt` y el sitemap. No hay copias
que mantener a mano.

## Páginas

| URL | Archivo | Notas |
|---|---|---|
| `/` | `pages/index.astro` | Portada para hoteles. Secciones nuevas en `components/portada/`. |
| `/hoteles/<slug>` | `pages/hoteles/[slug].astro` | `asistente-whatsapp`, `pagina-web`, `google`. Plantilla única; una entrada por página en `paginasServicio.ts`. |
| `/otros-negocios` | `pages/otros-negocios.astro` | Web, Visibilidad, Socio Tecnológico, paquetes y caso Aquamatic. |
| `/casos` | `pages/casos.astro` | Grupos "Hoteles" y "Otros negocios y organizaciones". Anclas `#due-hotel`, `#aquamatic`, `#fundacion`. |
| `/precios` | `pages/precios.astro` | Primero hoteles, después otros negocios. |
| `/guias` | `pages/guias/index.astro` | Índice de las guías para hoteles. En el footer, no en el menú. |
| `/guias/<slug>` | `pages/guias/[slug].astro` | Plantilla única; una guía por archivo en `src/content/guias/`. |
| `/privacidad`, `/terminos` | `pages/privacidad.astro`, `terminos.astro` | Contenido en `src/legal/`. Sin chat. |
| `/gracias.html` | `pages/gracias.astro` | `noindex`. Sin chat. |
| 404 | `pages/404.astro` | nginx la entrega con código 404. |
| `/bot.html` | `public/bot.html` | Página fija del bot de prospección. |

Todas responden con y sin `.html`; la `canonical` apunta siempre a la URL limpia.
Las URLs van **sin barra final** (`/casos/` redirige a `/casos`).

### Agregar una página para hoteles

1. `src/data/precios.ts` (`hotel`) y `src/data/hoteles.ts`: sus montos, su módulo y su plan.
2. `src/data/paginasServicio.ts`: una entrada nueva (y su `slug` en el tipo
   `PaginaServicioSlug`). Con eso ya existen la página, su `.md`, su lugar en el menú
   ("Para hoteles"), en el footer, en el sitemap, en `llms.txt` y en el catálogo JSON-LD.
3. Si lleva contenido propio (como la conversación de ejemplo), su caso en
   `pages/hoteles/[slug].astro`.
4. El `origen` nuevo se agrega a la lista `ORIGENES` de `scripts/verificar.js`, y el slug a `SERVICIOS`.
5. El menú tiene que seguir cabiendo en una fila: lo revisa `verificar.js`.

Las preguntas frecuentes solo repiten hechos que el sitio ya afirma: sin plazos, garantías
ni resultados que no estén escritos en otra parte.

### Agregar un caso

1. `src/data/casos.ts`: una entrada nueva (y su `id` en el tipo `CasoId`), con el texto
   aprobado por el cliente y su `grupo` (`hoteles` u `otros`). Aparece solo en `/casos` (con
   su ancla y en su grupo), en los `.md` y en `llms.txt`. La portada destaca solo Due Hotel.
   Si tiene sitio propio y está autorizado, va en el campo opcional `enlace` (texto y URL; se
   abre en otra pestaña). Sin `enlace` no se muestra nada.
2. Para que salga en "En uso en" de una página de módulo: su `id` en `enUso`, en
   `paginasServicio.ts`.

## Guías

Contenido útil para el dueño o administrador de un hotel, sirva o no como cliente. Brief y
reglas: `docs/brief-guias.md`; revisión de Arturo: `docs/revision-guias.md`.

- **Una guía = un archivo** en `src/content/guias/<slug>.md`: arriba los datos (título, SEO,
  fechas, respuesta corta, preguntas, relacionadas, cierre y fuentes; el esquema está en
  `src/content.config.ts` y el build falla si falta algo) y abajo el texto en Markdown. Con eso
  salen la página, su `.md`, el índice, el sitemap, `llms.txt`, los datos estructurados
  (`Article`, `BreadcrumbList`, `FAQPage`) y, si lleva `servicio`, el enlace desde esa página
  `/hoteles/…`. A mano, solo su `origen` en la lista `GUIAS` de `scripts/verificar.js`.
- **Al cambiar el texto, cambiar `actualizado`** (fecha visible, sitemap y `Article`). También es
  la fecha "Consultadas el" de las fuentes: volver a abrirlas antes de moverla.
- **Fuentes oficiales, abiertas antes de publicar.** Si una no dice lo que afirma la guía, se
  quita la frase. Leyes peruanas: solo gob.pe, Indecopi, SUNAT o El Peruano, y con "consulta tu
  caso con tu contador o abogado".
- Máximo dos menciones a SynaptekAI por guía, más el cierre. Due Hotel: solo el enlace a
  `/casos#due-hotel`. Montos: ninguno escrito a mano.
- **Mensajes para copiar = citas del Markdown** (`>`), con su título en la línea de arriba. Cada
  una lleva un botón "Copiar" (`BotonesCopiar.astro` + `src/scripts/copiar.ts`), que copia solo
  el mensaje, con sus saltos y su numeración. Sin JavaScript el botón no aparece. No usar citas
  para otra cosa.
- Es el único JavaScript propio de las guías, y solo va en las que tienen mensajes. Los enlaces
  externos, las tablas y las casillas los ajusta en el build
  `src/lib/rehypeGuias.mjs`; los estilos están en `src/styles/guias.css`.
- "dólares" solo se admite en la frase del artículo 6 de la guía de la página web
  (`sinExcepciones` en `verificar.js`).

## IndexNow (Bing)

`npm run indexnow` avisa a Bing de todas las URLs del sitemap de producción. **Solo cuando Arturo
lo pida**, después de publicar en `synaptekai.tech`; nunca automático ni para el sitio de prueba
(el dominio está fijo en `scripts/indexnow.js`). `npm run indexnow -- --simular` muestra qué
enviaría sin enviar nada. La clave es el archivo `public/<32 hexadecimales>.txt`: es pública por
diseño, no un secreto. No borrarla ni renombrarla.

## Fuentes

Manrope (texto) y Space Grotesk (títulos de bloques) están autoalojadas. Mientras se
descargan, el texto se dibuja con una fuente del sistema; si esa fuente ocupa otro ancho,
al llegar la definitiva los renglones se reparten distinto y la página salta.

- **Fuentes de respaldo ajustadas** (`src/styles/global.css`): caras `@font-face` que usan
  la fuente del sistema (Arial; Roboto en Android) escalada con `size-adjust` y con las
  medidas verticales de la fuente del sitio, una por peso. Con ellas el texto ocupa lo
  mismo antes y después.
- **Solo se aplican a la primera pantalla**: el hero de la portada, el encabezado de las
  páginas internas, y las páginas de gracias y 404 (`.hero-section`, `.cabecera-pagina`,
  `.pagina-simple`, `.legal-hero`). Ahí `--fuente-texto` y `--fuente-titulos` pasan a ser
  las pilas "estables". Aplicarlas a todo el texto se probó y se descartó: dibujar con
  esas caras es más lento y sumaba ~200 ms de layout en un móvil lento.
- **El titular del hero tiene su propia cara** (`--fuente-titular`), ajustada para que
  reparta sus renglones igual que Manrope en los 30 anchos de pantalla más comunes.
- **Usar siempre las pilas** `var(--fuente-texto)` y `var(--fuente-titulos)`; no escribir
  `'Manrope'` ni `'Space Grotesk'` a mano en un estilo.
- **Si cambia una fuente del sitio o el texto del titular del hero**, volver a medir con
  `node scripts/fuentes-respaldo.js` y copiar los valores a `global.css`.
- Los valores de Roboto están calculados con el archivo de la fuente, no comprobados en
  un teléfono Android.

`verificar.js` retiene las fuentes 1,5 s y exige que el desplazamiento acumulado (CLS)
quede por debajo de 0,05 en las cuatro páginas principales.

## Cabecera y menú

Menú: Soluciones ▾ (dos grupos: "Para hoteles" con las 3 páginas `/hoteles/…`, y "Para
cualquier negocio" con Páginas web y tiendas online y Otros servicios) · Caso de éxito ·
Precios · Cómo funciona · Contacto · botón de WhatsApp. "Recursos" sigue en el footer.
Footer: Hoteles, Otros negocios, Enlaces, Contacto (con las redes) y Legal. Siempre en una
sola fila:

- desde 1240 px: menú completo y botón "Hablar por WhatsApp" con texto;
- de 1024 a 1239 px: menú completo y botón de WhatsApp solo ícono;
- menos de 1024 px: menú hamburguesa, con "Soluciones" expandible.

El submenú se abre con clic, Enter, flecha abajo o al pasar el ratón, y se cierra con
Escape. Los cortes están en `src/styles/global.css`; el comportamiento, en `src/scripts/menu.ts`.

## Medición

- **GA4 solo se carga en `synaptekai.tech` y `www.synaptekai.tech`** (lo decide el script
  en línea de `Base.astro`). En cualquier otro dominio —localhost, el sitio de prueba— los
  eventos se escriben en la consola como `[GA4 · modo prueba] …`, sin ensuciar los datos reales.
- **La librería de GA4 se carga con retraso**, para que no compita con el dibujado de la
  página. La configuración queda en la cola (`dataLayer`) desde el inicio, pero `gtag.js`
  (177 kB) se pide recién al primer gesto del visitante (scroll, toque, clic, tecla) o, si
  no hace nada, 3 segundos después de que la página termina de cargar. Los eventos que
  ocurran antes esperan en la cola y se envían cuando la librería llega: no se pierden.
  Costo aceptado: quien se va antes de esos 3 segundos sin tocar nada no queda contado.
  Cargada de inmediato, la librería bajaba el rendimiento de Lighthouse de ~97 a ~89.
- Un único listener delegado (`src/scripts/medicion.ts`) dispara `contacto_whatsapp` en
  cada clic a un enlace `wa.me`, con dos parámetros: `origen` (el `data-origen` del enlace
  o de su contenedor) y `pagina` (la ruta, sin `.html`).
- Orígenes en uso: `header`, `footer`, `flotante` (chat); para hoteles `hero-hotel`
  (`hero-demo` si hay `DEMO_WHATSAPP`), `caso-due`, `modulo-asistente`, `modulo-web`,
  `modulo-google`, `plan-asistente`, `plan-reservas-directas`, `plan-web`, `plan-google`,
  `faq`, `contacto-hotel`; en las guías `guia-whatsapp`, `guia-reservas`, `guia-web` y
  `guia-resenas`; para otros negocios `otros-negocios`, `diseno-web`, `renueva-web`,
  `visibilidad`, `socio-tecnologico`, `paquete-asistente`, `paquete-360`; `comentarios`
  (enlace del footer); y `casos`,
  `precios`, `privacidad`, `terminos`, `gracias-checklist`. Los de la portada anterior
  (`hero`, `caso`, `contacto`, `redes`, `videos`, `inventario`, `servicio-*`) dejaron de
  existir en diciembre de 2026.
- Un enlace nuevo a WhatsApp necesita su `data-origen`; sin él se registra como `sin-origen`
  (`verificar.js` lo marca como fallo). Usar `BotonWhatsApp.astro` y `waLink()`.

## Modo de prueba: todo lo que no sea el dominio real

La misma imagen sirve el sitio real y cualquier copia; no hay variables de build.
**Producción es solo `synaptekai.tech` y `www.synaptekai.tech`.** Con cualquier otro
nombre —`nuevo.synaptekai.tech`, un dominio `*.easypanel.host`, la IP del servidor,
`localhost`— el sitio va en modo de prueba:

- nginx agrega `X-Robots-Tag: noindex, nofollow` a todas las respuestas;
- `/robots.txt` responde `Disallow: /` (el archivo `public/robots-prueba.txt`);
- la página muestra arriba una franja delgada "Sitio de prueba" (no está en el HTML: la
  inserta un script en `Base.astro` solo en ese caso; en producción el elemento no existe);
- Google Analytics no se carga: los eventos se escriben en la consola.

Así, una copia del sitio nunca compite con el real en Google ni ensucia sus datos, aunque
alguien olvide configurarla. La lista de dominios de producción está en dos lugares, que
se cambian juntos: `nginx.conf` (mapa `$sitio_prueba`) y `src/data/negocio.ts`
(`dominiosProduccion`).

## Para asistentes de IA y buscadores

- **Versión Markdown** de la portada, las 3 páginas `/hoteles/…`, `/casos`, `/precios`,
  `/guias` (y cada guía) y `/otros-negocios` (`/index.md`, `/hoteles/google.md`, `/otros-negocios.md`…), y
  **`/llms.txt`** (hoteles primero, otros negocios al final). Todo se genera desde `src/data`
  en `src/lib/markdown.ts`.
- nginx entrega el `.md` de una página cuando la petición trae `Accept: text/markdown`, y
  responde con `Vary: Accept` y una cabecera `Link` hacia el `.md`.
- **Datos estructurados** (JSON-LD): el negocio (`ProfessionalService`, área Perú) en todas
  las páginas (`Base.astro`), con un catálogo "Para hoteles y hospedajes" (audiencia
  `BusinessAudience` "Hoteles y hospedajes": schema.org no la admite en el negocio mismo) y
  otro "Para otros negocios"; `Service` con ofertas en PEN y audiencia, `FAQPage` y
  `BreadcrumbList` en las páginas de módulo; `FAQPage` en la portada; `BreadcrumbList` en el
  resto de las internas (`src/lib/datosEstructurados.ts`).
- `sitemap.xml` se genera desde `src/data/sitio.ts` (sin gracias, sin 404).
- `public/robots.txt` conserva la directiva `Content-Signal` (ai-train=no). No quitarla.

## nginx

`nginx.conf` decide las cabeceras con `map` y las agrega una sola vez en el bloque
`server`. **No poner `add_header` dentro de un `location`**: en nginx eso anula todas las
cabeceras heredadas para ese `location`.

Incluye: gzip; UTF-8 en `.md` y `.txt`; URLs sin extensión con `try_files`; caché de un año
e inmutable para `/_astro/` (nombres con hash) y `no-cache` para HTML, Markdown y texto;
página 404 propia; `X-Content-Type-Options` y `Referrer-Policy`; redirección 301 de
`www.synaptekai.tech` a `synaptekai.tech`; y el modo de prueba.

Si se agrega una página con versión Markdown fuera de `/`, `/casos`, `/precios`,
`/otros-negocios`, `/guias`, `/guias/…` o `/hoteles/…`, hay que sumarla al mapa `$pagina_md`. Las 301 de
`/servicios/…` son bloques `location ~` con `return 301` (sin `add_header` dentro).

## Build

- `npm ci` con `package-lock.json`. Una sola dependencia de producción: `astro`.
  (`@astrojs/check` y `typescript` son solo para `npm run check`, y no se instalan en Docker.)
- `Dockerfile` en dos etapas: Node construye el sitio y nginx lo sirve en el puerto 80.
  La capa de dependencias se reutiliza mientras no cambien `package.json` ni el lock.
- Medido en local (04/10/2026): 18 s sin caché; 6 s cuando solo cambia el código.
- **Pendiente:** actualizar Astro a la versión actual (la migración se quedó a propósito
  en 5.18). Hacerlo aparte, con `verificar.js` y `lighthouse.js` como red de seguridad.

## Localhost

```
npm install            # la primera vez
npm run dev            # desarrollo, con recarga: http://localhost:4321
npm run check          # tipos y plantillas: debe dar 0 errores
```

`npm run dev` sirve para maquetar, pero **no usa nginx**: la negociación de Markdown, la
página 404, las cabeceras y el modo de prueba solo existen en Docker. Para revisar de
verdad, igual que en producción:

```
docker build -t sinaptekai-web:astro .
docker rm -f synaptekai-web-astro
docker run -d --name synaptekai-web-astro -p 8081:80 sinaptekai-web:astro
```

Queda en http://localhost:8081, **en modo de prueba** (con la franja y con `noindex`),
porque `localhost` no es el dominio real. Para ver lo que responderá el dominio real,
sin tocar DNS: `curl -sI -H "Host: synaptekai.tech" http://localhost:8081/`.

## Verificación

```
node scripts/verificar.js                 # todo, contra http://localhost:8081
node scripts/verificar.js --paralelo      # lo mismo, repartido en 8 partes, 4 a la vez: la forma rápida
node scripts/verificar.js --http          # solo servidor: URLs, cabeceras, metas, Markdown, modo de prueba
node scripts/verificar.js --navegador     # solo navegador
node scripts/verificar.js --capturas dir  # además, capturas de cada página a 375 y 1280 px
node scripts/verificar.js --base https://nuevo.synaptekai.tech   # el entorno de prueba
node scripts/verificar.js --base https://synaptekai.tech         # el sitio real
node scripts/lighthouse.js                # Lighthouse móvil en /, /hoteles/asistente-whatsapp, /casos y /otros-negocios (acepta --base)
node scripts/lighthouse.js --como-real --veces 3   # el contenedor local servido como synaptekai.tech
node scripts/lighthouse.js --solo /casos --cpu 2   # una página; otro multiplicador de CPU (ver abajo)
node scripts/fuentes-respaldo.js          # mide las fuentes y calcula los ajustes de respaldo (ver "Fuentes")
```

`verificar.js` usa Chrome o Edge sin ventana y **no toca producción**: las llamadas a n8n
y a Google Analytics se responden ahí mismo con datos simulados, y el formulario del
checklist nunca llega a n8n. Contra localhost, cada página se abre con el nombre del
dominio real (Chrome lo resuelve hacia el contenedor) para revisarla como la verá el
público, y además se comprueba el modo de prueba con varios nombres de dominio. Contra el
sitio real tampoco deja rastro: no envía formularios ni visitas a Analytics.

Revisa cada página a 375, 768, 1280 y 1440 px (consola, peticiones fallidas, desborde
horizontal, cabecera en una fila), los enlaces a WhatsApp y su evento, el menú, las
anclas, el checklist, el popup, el chat, las 301, la franja de prueba y que la página no
salte cuando las fuentes llegan tarde. Marca como fallo "Oral Dent", "Óptica", "hostal",
"boutique", "lujo" y "complementarios" en lo publicado.

Metas de Lighthouse (móvil): Rendimiento ≥ 95; Accesibilidad, Buenas prácticas y SEO = 100.

**El equipo cambia la medición.** Lighthouse simula un teléfono lento multiplicando por 4 lo
que tarda el equipo, y supone un equipo rápido. El informe anota su `benchmarkIndex`: con
2000 o más, el ×4 es el correcto; un portátil en batería baja a ~1200 y entonces el mismo
sitio sale 10-20 puntos peor. Medir enchufado; si no se puede, `--cpu 2` con un índice de
~1200 equivale a las mismas condiciones (decirlo siempre al informar).

**Qué pesaba en móvil y cómo se resolvió (diciembre de 2026)** — no deshacerlo:
- El aro del botón del chat era un `conic-gradient` con máscara que se repintaba al girar:
  ahora es una imagen (`src/assets/chat/aro.webp`, `scripts/generar-aro-chat.mjs`) que gira
  con `transform`.
- El hero en táctil o con movimiento reducido se dibuja una sola vez, después de `load`, en
  un worker (`src/scripts/hero-worker.js`) sobre sus propios `OffscreenCanvas`; la página
  recibe las imágenes terminadas (`ImageBitmap`) y las muestra en sus `<canvas>` normales con
  `bitmaprenderer`. La constelación va a densidad 1 y el diagrama en su propio lienzo chico
  (#hero-flow), nítido. El modo animado de escritorio no cambió.
  **No usar `transferControlToOffscreen`:** un lienzo transferido queda como una superficie
  aparte para el compositor, y en un Android de gama de entrada (Redmi, Chrome 159) la
  portada descartaba ~16 % de los frames al deslizar, contra 0,6 % con lienzos normales
  (medido en el teléfono, diciembre de 2026). La emulación de Chrome en el equipo no lo
  reproduce: estas cosas se miden en un teléfono real por USB (adb + CDP).
- Las tarjetas (`.tilt-card`) ya no llevan `backdrop-filter`: sobre fondos lisos no se
  notaba y en móviles lentos hacía esperar a la GPU.
- En pantallas táctiles las tarjetas no usan 3D (sin `perspective` ni `preserve-3d`, y
  `transform: none` después de la entrada): en Android trababan el deslizamiento.
- El hero solo se redibuja si cambia el ancho (`observarAncho` en `hero.js`): la barra de
  direcciones de Android cambia el alto de la ventana al deslizar.

**Portada en el teléfono (menos de 768 px):** versión compacta definida al final de
`componentes.css` ("El sistema" sin viñetas, páginas web como lista, "El problema" y "Con y
sin" compactos). Mide ~40 % menos que la versión completa (11.076 px a 375 contra 18.580 en
diciembre de 2026). Al agregar una sección a la portada, revisar su versión de teléfono.
La portada debe pesar menos de 200 kB en la carga inicial. Fuera del dominio real el
sitio lleva `noindex` a propósito, así que `lighthouse.js` omite ahí la única auditoría
de SEO que exige que la página sea indexable; en `synaptekai.tech` se mide completa.

**Localhost y el sitio de prueba no cargan Google Analytics**, así que ahí Lighthouse no
puede medir lo que pesa. Para eso está `--como-real`: abre el contenedor local con el
nombre `synaptekai.tech`, de modo que la página carga Analytics de verdad, pero con el
envío de datos bloqueado (no queda ninguna visita registrada). Solo mide Rendimiento.

Nota: si el equipo tiene apagadas las animaciones del sistema, Chrome informa
`prefers-reduced-motion` y desactiva el desplazamiento suave. Las herramientas lo fuerzan
para probar el sitio con movimiento; el modo reducido se prueba aparte.

`scripts/optimizar-logo.mjs` generó `src/assets/marca/logo.webp` a partir del logo
original; se conserva por si cambia el logo. `scripts/generar-aro-chat.mjs` genera el aro
del chat y `scripts/generar-og-image.mjs` la imagen para redes (`public/assets/og-image.jpg`)
desde la plantilla `scripts/og-image.html`, con los textos de la portada y sin nombres ni
logos de clientes.
