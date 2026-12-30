# Brief: sección de guías para hoteles en synaptekai.tech

Fecha: 29/12/2026. Rama: `astro`. Nada de `main` sin aprobación explícita de Arturo.

## Para qué

synaptekai.tech ya está bien en lo técnico. Lo que le falta para aparecer en Google y en los asistentes de IA es contenido que responda lo que busca el dueño o administrador de un hotel. Esta sección lo resuelve: `/guias` y 4 guías útiles de verdad, que sirvan aunque el lector no contrate nada.

## Reglas

Siguen vigentes las de `CLAUDE.md` y `docs/brief-hoteles.md`. Las que más importan aquí:

- **Nada inventado:** ni cifras, ni porcentajes, ni estudios, ni testimonios, ni experiencias propias que no consten en el repo. Si una guía necesita un dato externo (una política de Google, una norma peruana), búscalo en la fuente oficial, enlázala y anota la fecha de consulta. Si no encuentras fuente oficial, quita el dato.
- **Leyes peruanas** (Libro de Reclamaciones, protección de datos personales, comprobantes): solo con enlace a gob.pe, Indecopi, SUNAT o El Peruano, y con la frase "consulta tu caso con tu contador o abogado". No des asesoría legal.
- **Palabras prohibidas:** "hostal", "boutique", "lujo", "primeros lugares en Google", tiempos de respuesta concretos y porcentajes de comisión.
- **No ataques a Booking ni a Airbnb.** Son un canal válido que conviene complementar.
- **El asistente no confirma reservas ni cobra.** Eso lo hace recepción.
- **Due Hotel:** solo se puede enlazar `/casos#due-hotel`. No agregues datos, frases ni capturas nuevas: su autorización cubre los textos ya aprobados.
- **Precios:** salen de `src/data/precios.ts`. No escribas montos a mano.
- **Venta:** máximo dos menciones a SynaptekAI por guía, más el llamado final. Si se lee como folleto, está mal.

## Las 4 guías

Cada una de 900 a 1.400 palabras, en español de Perú y tuteando. Estructura común:

1. H1 que coincida con lo que la gente busca.
2. **Respuesta corta** en las primeras 2 o 3 frases, que se entienda sola. Es lo que citan Google y las IA.
3. Desarrollo con H2 en forma de pregunta o de paso.
4. Algo para copiar y usar: una plantilla, una lista o una tabla.
5. De 3 a 5 preguntas frecuentes propias de la guía, sin repetir las de la portada.
6. Autor, fecha de publicación y fecha de actualización.
7. Enlaces a 1 o 2 guías hermanas y a la página de servicio que corresponda.

### 1. `/guias/whatsapp-hotel-de-noche`
**"Cómo atender el WhatsApp de tu hotel de noche sin perder reservas"**
- Qué puede hacer hoy un hotel sin pagar nada: mensaje de ausencia y respuestas rápidas de WhatsApp Business, turnos, y qué datos pedir en el primer mensaje.
- Hasta dónde llega eso y cuándo conviene un asistente.
- Qué debe hacer y qué no debe hacer un asistente: no inventar, no cobrar, pausarse cuando escribe una persona.
- **Para copiar:** mensaje de ausencia nocturno, mensaje que pide todos los datos de la reserva de una vez y mensaje de seguimiento para la mañana.
- Enlaza a `/hoteles/asistente-whatsapp`.

### 2. `/guias/reservas-directas-hotel`
**"Cómo conseguir más reservas directas en tu hotel"**
- Qué es una reserva directa y por qué conviene combinarla con las plataformas.
- Los cuatro puntos donde se pierde: no te encuentran, tu web no responde lo básico, nadie contesta el WhatsApp y nadie hace seguimiento.
- Qué hacer en cada uno, en orden de esfuerzo.
- **Para copiar:** lista de revisión de 10 puntos y una tabla sencilla para anotar de dónde llega cada reserva.
- Advierte que cada hotel revise lo que firmó con sus plataformas antes de publicar tarifas distintas.
- Enlaza a `/#paquetes`.

### 3. `/guias/pagina-web-para-hotel`
**"Qué debe tener la página web de un hotel"**
- Lo que el huésped busca primero: habitaciones con fotos reales, tarifa y qué incluye, ubicación, horarios de ingreso y salida, cochera, mascotas y forma de contacto.
- Lo que necesita Google: velocidad, celular, una página por tema y datos estructurados.
- Lo que hay que tener a tu nombre: dominio, hosting y cuentas de Google.
- Obligaciones en Perú, con fuente oficial.
- **Para copiar:** lista de contenido y fotos que el hotel debe juntar antes de pedir su web.
- Enlaza a `/hoteles/pagina-web`.

### 4. `/guias/resenas-google-hotel`
**"Cómo conseguir reseñas en Google para tu hotel sin romper las reglas"**
- Qué permite y qué prohíbe Google, con enlace a su política: nada de descuentos ni regalos a cambio, ni pedir reseñas solo a los contentos.
- Cuándo y cómo pedirla, y cómo responder a una buena y a una mala.
- **Para copiar:** mensaje para pedir la reseña, respuesta a una reseña positiva y respuesta a una negativa.
- Enlaza a `/hoteles/google`.

## Técnica

- Página índice `/guias` con las 4 guías, y una página por guía con la plantilla y los estilos actuales. Sin JavaScript nuevo, sin fuentes nuevas y sin imágenes pesadas.
- Los textos en su propio archivo de datos o colección, para agregar una guía nueva sin tocar plantillas.
- JSON-LD: `Article` (autor, fechas, `publisher` SynaptekAI), `BreadcrumbList` y `FAQPage` solo con las preguntas visibles.
- Versión Markdown de cada guía, `llms.txt` y `sitemap.xml` con las páginas nuevas.
- "Guías" en el footer, columna Enlaces. El menú no cambia.
- Un enlace desde cada página `/hoteles/…` a su guía.
- Orígenes de GA4: `guia-whatsapp`, `guia-reservas`, `guia-web`, `guia-resenas`.
- Autor visible: "Arturo Ramos, fundador de SynaptekAI". Es una propuesta: Arturo la confirma en la Fase 1.
- **IndexNow (para Bing):** archivo de clave en `public/` y un comando `npm run indexnow` que avise de las URLs del sitemap. Solo para producción y solo cuando Arturo lo pida; nunca automático ni desde el sitio de prueba.

## Fases

> Estado (29/12/2026): Fase 1 revisada (`docs/revision-guias.md`) y Fase 2 construida en `astro`.
> Los textos viven en `src/content/guias/`. Antes de la Fase 3, poner en cada guía la fecha real de
> publicación (`publicado` y `actualizado`).

**Fase 1 — Borradores.** Revisa `git status` y que `astro` esté al día con `main`. Escribe las 4 guías en `docs/guias/*.md`, cada una con su lista de fuentes (enlace y fecha de consulta) y las dudas que tengas. No toques el sitio. Haz commit local y DETENTE: Arturo aprueba los textos.

**Fase 2 — Páginas.** Con los textos aprobados, construye la sección, actualiza `verificar.js`, `CLAUDE.md` y `docs/textos-nuevos.md`, haz push de `astro` y avisa para el Deploy en `sitio-web-nuevo`. Verifica en `https://nuevo.synaptekai.tech` y DETENTE.

**Fase 3 — Producción.** Solo con aprobación explícita: fusión a `main`, Deploy manual en `sitio-web`, verificación, y lista de URLs para pedir indexación en Search Console y en Bing.
