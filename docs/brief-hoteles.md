# Brief: synaptekai.tech para hoteles

> Brief original del 13/12/2026, tal como se le pasó a Claude Code. Lo que se decidió después
> está en `docs/plan-hoteles.md` (aprobación de la Fase 0 y sus 7 decisiones) y en la sección
> **"Revisión de la Fase 1"** al final de este archivo. Si algo choca con el brief, mandan esas
> decisiones. El estado actual está en la sección **"Estado"**, al final.

---

Vamos a reposicionar synaptekai.tech. Hoy es una agencia de automatización para cualquier negocio. Pasa a ser **el sistema de reservas directas para hoteles y hospedajes del Perú**.

Es un cambio de POSICIONAMIENTO, CONTENIDO Y ESTRUCTURA, no un rediseño:
- La marca, la paleta (oscuro, índigo/violeta, teal), las fuentes, el logo, las animaciones y la arquitectura Astro + `src/data` se mantienen.
- La calidad técnica actual no puede bajar: Lighthouse 99–100, CLS ~0, HTML real, versiones Markdown, llms.txt, JSON-LD y GA4 diferido.

Lee primero CLAUDE.md. Sus reglas siguen vigentes, salvo lo que este brief cambia explícitamente.

## REGLAS
- Trabaja en la rama `astro`. Haz commits locales por fase. Push de `astro` solo cuando yo lo apruebe. Nada de `main` hasta la Fase 5, con aprobación explícita.
- No inventes cifras, porcentajes, rankings, plazos, garantías ni funciones. Todo texto nuevo va a `docs/textos-nuevos.md` con su fuente.
- Prohibido en todo el sitio:
  - "hostal", "boutique", "lujo";
  - porcentajes de comisión de Booking o Airbnb;
  - "primeros lugares en Google";
  - tiempos de respuesta concretos (salvo los de METRICAS_DUE_HOTEL);
  - "confirma la reserva" o "cobra" referido al asistente (en Due Hotel la confirmación y el cobro los hace recepción).
- No ataques a Booking ni a Airbnb: los hoteles venden ahí y Due Hotel también. El mensaje es positivo: más reservas directas, sin comisión por reserva.
- El asistente del producto se llama "tu asistente de reservas". "Sofía" es el nombre del asistente de Due Hotel y solo aparece en su caso.
- Los precios son los de `PRECIOS_HOTEL` y los que ya están publicados; no cambies ninguno. No menciones lo que paga ningún cliente.
- Solo español. Precios solo en soles. Verifica en 375, 768, 1280 y 1440 px.
- No se puede romper:
  - el webhook y los campos del checklist;
  - `/assets/checklist-automatizacion.pdf`;
  - el webhook del chat, con los mismos id existentes (si agregas id nuevos, avísame);
  - `/privacidad`, `/terminos`, `/bot`, `/bot.html`, `/gracias`, `/gracias.html`;
  - la redirección de www;
  - el modo prueba por dominio;
  - el evento `contacto_whatsapp` con `origen` y `pagina`;
  - la constante del testimonio.

## DATOS (fuente única en src/data; si un valor es null o false, lo que depende de él no se renderiza)

```
PRECIOS_HOTEL
  asistente_reservas:  instalación desde S/800 · S/100/mes
  reservas_directas:   instalación desde S/900 · S/120/mes   (recomendado)
  web_hotel:           S/900 – S/1,500, pago único · mantenimiento opcional S/80–120/mes
  google_hotel:        instalación desde S/500 · S/80/mes
  nota_sistema:        "Si tomas el sistema completo (asistente + web + Google), coordinamos un precio personalizado."
  nota_google:         "Las tarjetas QR/NFC y la gestión de Google Ads se cotizan aparte. La pauta la pagas directo a Google."
  nota_web:            "El hosting y el dominio se pagan directo al proveedor, a nombre de tu hotel."
RESENA_GOOGLE_EN_PRODUCCION = false
COMO_NOS_CONOCISTE_EN_PRODUCCION = false
DEMO_WHATSAPP = null
METRICAS_DUE_HOTEL = null      // lista de { valor, texto }; se llena después
TESTIMONIO = null
```

---

## FASE 0 — Plan (sin editar)
1. Revisa `git status`, haz `git fetch` y compara `astro` con `main`. Si hay cambios sin commit, o si `astro` está detrás de `main`, dime qué encontraste y cómo propones ponerla al día, y DETENTE.
2. Entrégame en `docs/plan-hoteles.md`:
   - el mapa de cada sección y página actual a su destino (se queda, se reescribe, se muda a /otros-negocios o se elimina);
   - la lista de redirecciones 301;
   - los archivos de `src/data` que vas a tocar;
   - qué pasa con los id del chat;
   - los riesgos que veas.

DETENTE y espera mi aprobación.

---

## FASE 1 — Portada para hoteles

Usa el orden y los textos de abajo. Ajusta la longitud solo si el diseño lo exige, sin cambiar el sentido.

**1. Hero**
- Etiqueta: "Para hoteles y hospedajes"
- H1: "Convierte cada consulta de WhatsApp en una reserva directa, a cualquier hora"
- Bajada: "Asistente de reservas por WhatsApp, página web propia y presencia en Google para hoteles y hospedajes del Perú. Más reservas directas, sin comisión por reserva y con tu recepción siempre al mando."
- Línea de confianza: "Responde en segundos, de día y de noche · Cuota fija, sin comisión por reserva · Tu equipo toma el control cuando quiere"
- Botones:
  - "Ver el caso de Due Hotel" → `/casos#due-hotel`
  - "Escríbenos por WhatsApp" → mensaje "Hola, tengo un hotel/hospedaje y quiero más reservas directas"
  - Si `DEMO_WHATSAPP` no es null, el primer botón pasa a ser "Pruébalo tú mismo por WhatsApp".
- Diagrama del hero (FLOW_NODES): entrada "Huésped escribe por WhatsApp" → "Asistente de reservas" → salidas "Cotiza con tus tarifas", "Registra la solicitud" y "Avisa a recepción".

**2. El problema** — Título: "Lo que le pasa a casi todo hotel con WhatsApp". 4 tarjetas:
- **Las consultas llegan cuando recepción está ocupada.** Check-ins, llamadas, huéspedes en el mostrador. Y muchas consultas llegan de tarde y de noche.
- **Las mismas preguntas, todos los días.** Precio, desayuno, hora de ingreso, cochera, mascotas, factura. Tu equipo escribe lo mismo una y otra vez.
- **Reservas a medias.** Los datos llegan sueltos, sin fechas o sin celular, y la solicitud se enfría o se pierde.
- **Más reservas por plataformas que por ti.** Cada reserva por plataforma paga comisión. Tu WhatsApp y tu web deberían ser tu canal más rentable.

**3. El sistema** — Título: "Un solo sistema para recibir reservas directas". Bajada: "Tres piezas que trabajan juntas. Puedes empezar por una."

- **Módulo 1 — Asistente de reservas por WhatsApp** (en tu mismo número):
  - Responde al instante con la información de tu hotel: habitaciones, tarifas vigentes, horarios de ingreso y salida, garantía, servicios y ubicación.
  - Cotiza con tus tarifas reales: el precio lo calcula el sistema, no lo inventa la IA.
  - Pide los datos de la reserva en un solo mensaje y deja la solicitud completa registrada en tu hoja de reservas, con aviso inmediato a recepción.
  - Si prefieres, lleva al huésped a tu motor de reservas para que reserve solo.
  - La confirmación y el cobro siguen en manos de tu recepción: el asistente no comparte datos de pago hasta que recepción confirma la disponibilidad.
  - Tu equipo toma el control cuando quiere: si recepción escribe, el asistente se pausa.
  - Reconoce a tus clientes frecuentes y avisa a recepción para que los atienda personalmente.
  - Atiende varias conversaciones a la vez, entiende audios y registra si el huésped quiere boleta o factura.
  - Responde solo lo que tu hotel ofrece: lo que no sabe, lo consulta con recepción en vez de inventar.
- **Módulo 2 — Página web del hotel:**
  - Rápida y pensada para el celular, con habitaciones, tarifas, ubicación y reserva directa.
  - Conectada al asistente: el huésped pasa de la web al WhatsApp con el mensaje listo, y medimos de dónde llega cada contacto.
  - Preparada para Google y para asistentes de IA.
  - Dominio y hosting a nombre de tu hotel.
- **Módulo 3 — Google: Maps, búsquedas y anuncios:**
  - Perfil de Empresa ordenado: fotos, servicios, horarios y reseñas reales.
  - Google Analytics y Search Console para saber cómo te encuentran.
  - Campañas de búsqueda con medición de conversiones (opcional).
  - Reporte mensual con datos reales.
- Si `RESENA_GOOGLE_EN_PRODUCCION` es true, suma al módulo 1: "Al terminar la estadía, le pide al huésped su reseña en Google."
- Si `COMO_NOS_CONOCISTE_EN_PRODUCCION` es true, suma: "Registra cómo te conoció cada huésped."

**4. Caso Due Hotel** (resumen destacado, con enlace al caso completo en `/casos#due-hotel`):
- Chips: Hotel corporativo · Trujillo · Asistente + web + Google
- Problema (aprobado): "Toda la atención del hotel pasaba por un solo WhatsApp. Recepción respondía las mismas preguntas una y otra vez, y en horas punta algunas consultas tardaban en ser atendidas."
- Solución (nueva, aprobada por Mario): "Sofía, su asistente de reservas en el mismo WhatsApp del hotel, informa, cotiza y deja cada solicitud registrada con aviso a recepción. Después llegaron su web nueva, conectada con Sofía, y su presencia en Google: Perfil de Empresa, Analytics y campañas de búsqueda."
- Resultado:
  - texto aprobado: "En producción desde agosto de 2026, atendiendo varias conversaciones a la vez. Construida, probada y lanzada en 4 días, 100% a distancia, de Arequipa a Trujillo.";
  - más las cifras de `METRICAS_DUE_HOTEL` si no es null;
  - más la línea nueva "Cliente desde agosto de 2026: hoy también llevamos su web y su presencia en Google."
- Todo el caso está aprobado por el cliente para esta web (no para redes sociales). Se publica igual en prueba y en producción.

**5. Con y sin** — Tabla de dos columnas, sin cifras:
| Sin sistema | Con SynaptekAI |
|---|---|
| Consultas que esperan respuesta | Respuesta en segundos, a cualquier hora |
| Recepción escribe lo mismo todo el día | Recepción se dedica a confirmar y atender |
| Datos de reserva incompletos | Solicitudes completas registradas y avisadas |
| Dependes de las plataformas | Más reservas por tu WhatsApp y tu web, sin comisión por reserva |
| No sabes de dónde llega cada huésped | Reporte mensual con datos reales |

**6. Cómo funciona** — Título: "En funcionamiento en una semana":
- **01 — Conocemos tu hotel.** Habitaciones, tarifas, políticas y las preguntas que más recibe tu recepción.
- **02 — Construimos tu asistente.** Lo armamos con esa información y lo probamos con conversaciones reales antes de conectarlo.
- **03 — Lo conectamos.** A tu mismo WhatsApp, a tu hoja de reservas y al aviso de recepción.
- **04 — Lo afinamos contigo.** "Durante el primer mes revisamos contigo sus conversaciones reales y ajustamos respuestas y reglas cada semana. La primera semana es de prueba, sin costo: si no te sirve, no seguimos." (Esta última frase es la ya aprobada, tal cual.)

**7. Planes para hoteles** — Las 4 opciones de `PRECIOS_HOTEL`, con sus notas:
- **Asistente de reservas:** las viñetas del módulo 1, salvo la de clientes frecuentes y las que dependen de flags.
- **Reservas Directas (recomendado):** "Todo lo del Asistente de reservas", más alerta de clientes frecuentes y reporte mensual con datos reales, más las viñetas de reseñas y "¿cómo nos conociste?" solo si sus flags son true. NO incluyas "publicación en redes", "reactivación de clientes inactivos" ni "recordatorios": no están implementados para hoteles.
- **Web del hotel** y **Google para hoteles:** viñetas de sus módulos.

**7.b Páginas web y tiendas online** (ancla `#diseno-web`, justo después de los planes de hotel). La oferta de webs NO sale de la portada. Sección compacta, titulada "Páginas web y tiendas online para cualquier negocio", con los textos y precios actuales:
- los 4 planes: Landing Page, Corporativo, Con funcionalidades y Tienda online;
- el banner "Renueva tu Página Web";
- el rescate y migración de web y dominio;
- al final, "Ver todos los servicios para otros negocios →" (enlace a `/otros-negocios`).

**8. Preguntas frecuentes** (con JSON-LD FAQPage):
- **¿Reemplaza a mi recepcionista?** No. Atiende lo repetitivo y deja lista cada solicitud. La confirmación, el cobro y los casos especiales siguen con tu equipo, que toma el control cuando quiere.
- **¿Funciona con mi sistema de reservas?** Sí, convive con él y no lo reemplaza. El asistente puede llevar al huésped a tu motor de reservas, y la disponibilidad la confirma tu recepción.
- **¿Usa mi mismo número de WhatsApp?** Sí, funciona en el número que tus huéspedes ya conocen.
- **¿Puede inventar precios o prometer algo que no tenemos?** Responde solo con la información de tu hotel. Los precios los calcula el sistema con tus tarifas, y lo que no sabe lo consulta con recepción.
- **¿Qué pasa con los huéspedes que reservaron por Booking o Airbnb?** Los reconoce y deriva a recepción los cambios de esas reservas.
- **¿Cobran comisión por reserva?** No. Pagas una instalación y una cuota mensual fija.
- **¿Cuánto tarda en estar listo?** Una semana para tenerlo funcionando, y el primer mes lo afinamos contigo. La primera semana es de prueba, sin costo.
- **¿Trabajan fuera de Arequipa?** "Sí. La implementación es 100% remota, para negocios en todo el Perú. Due Hotel y Aquamatic, por ejemplo, están en Trujillo." (aprobada)

**9. Recurso gratuito y contacto**
- El checklist y su popup quedan como están (dependen de n8n), después de las preguntas frecuentes.
- Formulario de contacto:
  - Título: "¿Cuántas consultas de tu hotel se quedan sin respuesta esta noche?"
  - Campos: Nombre, Hotel u hospedaje, Ciudad, "¿Qué te gustaría mejorar?"
  - Sigue abriendo WhatsApp con el mensaje prellenado.
- El formulario de comentarios queda igual.

**Se elimina de la portada:** la lista de rubros, Más servicios, Servicios complementarios, el caso Oral Dent y el caso Aquamatic (este último se muda a `/otros-negocios`).

**Meta:**
- title: "SynaptekAI | Reservas directas por WhatsApp para hoteles en Perú"
- description: "Asistente de reservas por WhatsApp, web propia y presencia en Google para hoteles y hospedajes del Perú. Más reservas directas, sin comisión por reserva. Implementación 100% remota."

Comparación: capturas de la portada actual y la nueva en los 4 anchos, en `.work/comparacion-hoteles/`. Haz commit, DETENTE y espera mi revisión de textos.

---

## FASE 2 — Páginas

**`/hoteles/asistente-whatsapp`, `/hoteles/pagina-web` y `/hoteles/google`.** Una página por módulo, con la plantilla de servicio que ya existe:
- encabezado;
- qué incluye;
- precio;
- caso Due Hotel;
- 3–5 preguntas frecuentes de la Fase 1 que apliquen;
- cierre.

Si cabe sin romper el rendimiento, agrega en `/hoteles/asistente-whatsapp` una conversación de ejemplo dibujada en HTML/CSS, con un hotel ficticio ("Hotel Ejemplo") y marcada visiblemente como "Ejemplo". Nunca uses conversaciones ni datos reales de Due Hotel.

**`/otros-negocios`.** Título: "También trabajamos con otros negocios". Contiene, con sus textos y precios actuales:
- Páginas web a medida (los 4 planes + el banner "Renueva tu Página Web");
- Visibilidad en Google e IA;
- Socio Tecnológico;
- Asistente virtual y automatización (paquetes Asistente Virtual y Crecimiento 360° actuales, sin la viñeta de publicación en redes);
- el caso Aquamatic completo (texto aprobado).

**`/casos`:**
- Primero "Hoteles": Due Hotel, con el texto de la Fase 1.
- Después "Otros negocios": Aquamatic.
- Oral Dent se elimina de todo el sitio, incluidos el chat, llms.txt, los Markdown y el JSON-LD.
- El testimonio sigue con su constante.

**`/precios`:**
- Primero "Hoteles": `PRECIOS_HOTEL` con sus notas.
- Después "Otros negocios": web, Visibilidad, Socio Tecnológico y paquetes generales.
- Se eliminan los complementarios.

**Redirecciones 301** (en nginx):
| Desde | Hacia |
|---|---|
| `/servicios/asistentes-whatsapp` | `/hoteles/asistente-whatsapp` |
| `/servicios/paginas-web` | `/otros-negocios#paginas-web` |
| `/servicios/visibilidad-google-ia` | `/otros-negocios#visibilidad-google` |
| `/servicios/socio-tecnologico` | `/otros-negocios#socio-tecnologico` |
| `/servicios/automatizacion` | `/otros-negocios#automatizacion` |
| `/servicios/complementarios` | `/otros-negocios` |

Incluye también sus versiones `.md` y `.html` si existen.

**Menú:**
- Soluciones ▾, con dos grupos:
  - "Para hoteles": Asistente de reservas · Página web del hotel · Google;
  - "Para cualquier negocio": Páginas web y tiendas online (`/otros-negocios#paginas-web`) · Otros servicios (`/otros-negocios`).
- Caso de éxito (`/casos`)
- Precios
- Cómo funciona
- Contacto
- Botón de WhatsApp

"Otros negocios" va también en el footer. Vuelve a medir la cabecera en una fila en todos los anchos.

**Footer:** eslogan nuevo, "Reservas directas para hoteles y hospedajes". Columnas: Hoteles, Otros negocios, Enlaces, Contacto, Legal.

**Chat del sitio:**
- Saludo y lista orientados a hoteles primero: asistente de reservas, web del hotel, Google.
- Después "Otro tipo de negocio".
- Los complementarios salen de la lista.
- Conserva los id existentes. Si necesitas id nuevos, avísame antes, porque el webhook de n8n los recibe.

Haz commit y sigue con la Fase 3.

---

## FASE 3 — SEO, IA, medición y limpieza
1. Title, description, canonical, Open Graph y JSON-LD por página:
   - en todas, Organization/ProfessionalService con audiencia "hoteles y hospedajes" y areaServed Perú;
   - Service con offers en PEN en las páginas de módulo;
   - FAQPage;
   - BreadcrumbList.
2. Regenera desde src/data los Markdown de cada página, llms.txt (presentación nueva centrada en hoteles; "otros negocios" al final) y sitemap.xml (sin las URLs redirigidas, con las nuevas).
3. GA4: orígenes nuevos para los botones nuevos (hero-hotel, caso-due, modulo-asistente, modulo-web, modulo-google, plan-asistente, plan-reservas-directas, plan-web, plan-google, faq, contacto-hotel, otros-negocios). Conserva el evento y el parámetro `pagina`.
4. Bug a corregir: la franja "Sitio de prueba" hoy está en el HTML de producción, oculta con `display:none`. Los lectores de texto y los bots de IA la leen y creen que el sitio es de prueba. Que solo exista en el HTML cuando el host es de prueba (o que la inserte el script solo en ese caso), sin afectar CLS.
5. Verificación completa:
   - Lighthouse móvil en `/`, `/hoteles/asistente-whatsapp`, `/casos` y `/otros-negocios`: rendimiento ≥ 95; accesibilidad, buenas prácticas y SEO = 100;
   - CLS con fuentes retenidas ≤ 0.05;
   - todas las URLs que no se pueden romper;
   - las 301;
   - los formularios con el mismo webhook (sin enviar);
   - grep sin "Oral Dent", "Óptica", "hostal", "boutique" ni "complementarios" en lo publicado.
6. Actualiza `docs/textos-nuevos.md` (cada texto nuevo con su fuente) y CLAUDE.md (estructura nueva, flags, y la regla de que cualquier cifra nueva de Due Hotel necesita el visto bueno del cliente antes de producción).

Haz commit. DETENTE y entrégame el resumen, las capturas de todas las páginas a 375 y 1280 px, Lighthouse y `textos-nuevos.md`.

---

## FASE 4 — Sitio de prueba
Cuando yo lo apruebe, haz push de `astro` y dime que toque Deploy en `sitio-web-nuevo`. Después de mi confirmación, verifica en `https://nuevo.synaptekai.tech`, incluido el caso nuevo de Due Hotel.

DETENTE hasta mi visto bueno.

## FASE 5 — Producción
Solo con mi aprobación explícita. Si `METRICAS_DUE_HOTEL` sigue en null, el caso sale sin cifras.
1. Fusiona en `main`, haz push y dime que toque Deploy en `sitio-web`.
2. Verifica en `https://synaptekai.tech`, con Lighthouse completo.
3. Dame el plan de vuelta atrás y lo que me toca hacer a mí: Search Console (sitemap, indexación de las páginas nuevas) y revisar las 301.

---

## Revisión de la Fase 1 (aprobada por Arturo el 13/12/2026)

Los textos de la Fase 1 quedaron aprobados, incluidos los que redactó Claude Code, con estos cambios:

1. **Sin promesa de tiempo** (aún no hay cifras medidas de Sofía):
   - Hero: "Responde en segundos, de día y de noche" → "Responde de día y de noche".
   - Tabla "Con y sin": "Respuesta en segundos, a cualquier hora" → "Respuesta automática a cualquier hora".
   - Módulo 1: "Responde al instante con la información de tu hotel…" → "Responde a cualquier hora con la información de tu hotel…".
   - Anotar en `textos-nuevos.md` que "en segundos" se puede volver a poner si `METRICAS_DUE_HOTEL` lo confirma.
2. **Tarjetas de planes.** El detalle completo ya está en "El sistema", así que la tarjeta "Asistente de reservas" se acorta a estas 5 viñetas:
   - Responde a cualquier hora con la información de tu hotel.
   - Cotiza con tus tarifas reales.
   - Registra cada solicitud completa y avisa a recepción.
   - Tu equipo toma el control cuando quiere.
   - Entiende audios y atiende varias conversaciones a la vez.

   "Reservas Directas" se queda como está (todo lo del Asistente, clientes frecuentes y reporte mensual). Las dos tarjetas de arriba deben quedar parejas en altura.
3. **Lighthouse de la portada** (71–83 por la animación del hero con Chrome 158 y Lighthouse 13.8): se corrige en la Fase 3, con estas condiciones:
   - el hero se ve igual en la primera pantalla;
   - se respeta `prefers-reduced-motion`;
   - en agosto de 2026 un IntersectionObserver congelaba la constelación del hero: si se usa uno para pausarla fuera de pantalla, probar que vuelva a moverse al regresar al hero.
4. **Workflow "Chat Widget - Conversaciones" de n8n:** no se toca en este trabajo. Lee `body.servicio_elegido` y `body.mensaje`, pero la web envía `servicioElegido`, `mensajes` (lista) y `paginaOrigen`. Arturo lo revisa y se arregla aparte.

## Estado

- **13/12/2026** · Fase 0 aprobada (ver `docs/plan-hoteles.md`).
- **13/12/2026** · Fase 1 terminada: commit local `12d0bd5` en `astro`, sin push.
- **21/12/2026** · La revisión de la Fase 1 no se llegó a aplicar (la conversación de Claude Code se perdió). Siguiente paso: aplicarla en su propio commit y seguir con la Fase 2 y la Fase 3, deteniéndose al terminar la 3.
- **21/12/2026** · Revisión de la Fase 1 aplicada (puntos 1 y 2) en su propio commit local. El punto 3 (Lighthouse de la portada) va en la Fase 3.
- **21/12/2026** · Fase 2 terminada en su commit local: páginas `/hoteles/…` y `/otros-negocios`, `/casos` y `/precios` por grupos, 301, menú "Soluciones ▾", footer y chat (sin ids nuevos). Fuera Oral Dent, complementarios y videos.
- **22/12/2026** · Fase 3 terminada en su commit local (sin push): metas y JSON-LD, Markdown y `llms.txt`, franja de prueba fuera del HTML, imagen para redes nueva (por aprobar) y rendimiento móvil (aro del chat, hero en un worker, tarjetas sin desenfoque). Lighthouse medido con el equipo en batería: ver el resumen de la Fase 3. Siguiente paso: revisión de Arturo y, con su aprobación, la Fase 4.
- **22/12/2026** · Arturo aprueba la Fase 3, los textos y la imagen para redes, con dos ajustes ("a nombre de tu hotel" en la página web del hotel y el precio de "Asistente virtual y automatización" en el chat), en su propio commit. Fase 4: push de `astro` y Deploy en `sitio-web-nuevo`. Lighthouse lo mide Arturo con PageSpeed Insights sobre nuevo.synaptekai.tech.
- **22/12/2026** · Fase 4: `astro` (`4db4b79`) publicada en nuevo.synaptekai.tech y verificada sin fallos. PageSpeed Insights (Arturo): rendimiento 100 en móvil y escritorio en la portada, `/otros-negocios` y `/hoteles/asistente-whatsapp`; único fallo, contraste de la hora en los mensajes del huésped de la conversación de ejemplo (accesibilidad 96 en escritorio), corregido en su propio commit.
- **22/12/2026** · Ajustes previos a producción en `astro`: portada compacta en el teléfono (−40 %), checklist y popup en `/otros-negocios`, "Déjanos un comentario" en el footer (`23ab792`), y arreglo de la traba en Android medido en un Redmi por USB: los lienzos del hero ya no se transfieren al worker; de 16,4 % a 0,6 % de frames descartados, igual que el sitio anterior (`3f568f5`).
- **22/12/2026** · **Fase 5: en producción.** Tag `pre-hoteles` en `85a0e38` (el sitio anterior), fusión de `astro` en `main` (`c79c227`, commit de fusión) y Deploy en `sitio-web`. `verificar.js` contra https://synaptekai.tech: todo en orden (indexable, robots abierto, Google Analytics cargando con retraso, sin franja, 301, www → sin www, `/privacidad`, `/terminos`, `/bot`, `/gracias`). Pendiente de Arturo: Search Console (sitemap e indexación de las páginas nuevas) y revisar las 301 en el informe de páginas.
