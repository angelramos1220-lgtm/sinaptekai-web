// Textos de las páginas internas (todo lo que no es la portada).
// Los que no existían en el sitio anterior están listados en docs/textos-nuevos.md.

import { textos } from './textos';

export const textosPaginas = {
  // Menú, migas y footer
  menuSoluciones: 'Soluciones',
  grupoHoteles: 'Para hoteles',
  grupoOtros: 'Para cualquier negocio',
  menuWebOtros: 'Páginas web y tiendas online',
  menuOtrosServicios: 'Otros servicios',
  menuPrecios: 'Precios',
  migasInicio: 'Inicio',
  migasEtiqueta: 'Estás en',
  menuPrincipal: 'Menú principal',
  pieHoteles: 'Hoteles',
  pieOtros: 'Otros negocios',
  pieSitio: textos.footLinks,
  pieLegal: 'Legal',
  pieEtiqueta: 'Pie de página',

  // Portada
  verMas: 'Ver más →',
  /** Solo para lectores de pantalla: "Ver más sobre {servicio}". */
  verMasSobre: 'sobre',

  // Plantilla de página de servicio
  incluyeTitulo: 'Qué incluye',
  precioTitulo: 'Precio',
  enUsoTitulo: 'En uso en',
  enUsoEnlace: 'Ver el caso completo →',
  faqTitulo: 'Preguntas frecuentes',
  /** Botón de WhatsApp de la cabecera y del cierre de cada página. */
  botonWhatsApp: textos.ctaWa,
  llamadoTitulo: textos.ctaTitle,
  llamadoBajada: textos.ctaSub,
  llamadoCorreo: textos.orEmail,

  // Secciones propias de algunas páginas
  comparativaTitulo: 'Comparativa de los paquetes',

  // /casos
  casos: {
    seoTitulo: 'Casos de éxito | SynaptekAI',
    seoDescripcion: 'Negocios reales que ya trabajan con nosotros: Due Hotel, hotel corporativo en Trujillo, y Aquamatic Lavandería.',
    etiqueta: textos.casosLabel,
    titulo: textos.casosTitle,
    origen: 'casos',
  },

  // /precios
  precios: {
    seoTitulo: 'Precios | SynaptekAI',
    seoDescripcion: 'Precios en soles: planes para hoteles y hospedajes, páginas web, visibilidad en Google y paquetes de automatización para otros negocios.',
    etiqueta: 'Precios',
    titulo: 'Todos los precios, en una sola página',
    bajada: 'Todos los precios están en soles (S/).',
    hoteles: 'Hoteles',
    otros: 'Otros negocios',
    paquetes: textos.pkgLabel,
    masServicios: textos.addonsLabel,
    masServiciosBajada: textos.addonsTitle,
    web: textos.webLabel,
    webBajada: textos.webSub,
    mensajeWhatsApp: 'Hola, quiero una cotización para mi negocio',
    origen: 'precios',
  },

  // /guias (los textos de cada guía están en src/content/guias)
  guias: {
    seoTitulo: 'Guías para hoteles y hospedajes | SynaptekAI',
    seoDescripcion: 'Guías prácticas para hoteles del Perú: atender WhatsApp de noche, conseguir reservas directas, la página web del hotel y las reseñas en Google.',
    etiqueta: 'Guías',
    chip: 'Guía para hoteles',
    titulo: 'Guías para hoteles',
    bajada: 'Pasos concretos, mensajes para copiar y listas de revisión que puedes usar hoy en tu hotel.',
    leer: 'Leer la guía →',
    por: 'Por',
    publicado: 'Publicado el',
    actualizado: 'Actualizado el',
    indice: 'En esta guía',
    respuestaCorta: 'Respuesta corta:',
    sigueLeyendo: 'Sigue leyendo',
    fuentes: 'Fuentes',
    consultadas: 'Consultadas el',
    /** Botón de los mensajes para copiar. */
    copiar: 'Copiar',
    copiado: 'Copiado',
    /** Aviso para el lector de pantalla si el navegador no deja copiar (el texto queda seleccionado). */
    copiarError: 'No se pudo copiar. El mensaje quedó seleccionado.',
    /** En las páginas /hoteles/…, antes del enlace a su guía. */
    relacionada: 'Guía relacionada:',
  },

  // /otros-negocios
  otrosNegocios: {
    seoTitulo: 'Páginas web, Google y automatización para cualquier negocio | SynaptekAI',
    seoDescripcion: 'Páginas web y tiendas online a medida, visibilidad en Google e IA, soporte técnico y asistentes virtuales por WhatsApp para cualquier negocio.',
    etiqueta: 'Otros negocios',
    titulo: 'También trabajamos con otros negocios',
    bajada: 'Páginas web y tiendas online, presencia en Google, soporte técnico y asistentes virtuales para cualquier tipo de negocio.',
    web: 'Páginas web a medida',
    visibilidad: 'Visibilidad en Google e IA',
    socio: 'Socio Tecnológico',
    automatizacion: 'Asistente virtual y automatización',
    caso: textos.casoLabel,
    mensajeWhatsApp: 'Hola, quiero saber más sobre los servicios de SynaptekAI para mi negocio',
    origen: 'otros-negocios',
  },

  // Página de gracias (mismos textos que la anterior)
  gracias: {
    seoTitulo: '¡Gracias! Tu checklist está en camino - SynaptekAI',
    seoDescripcion: 'Tu checklist de automatización está en camino. También puedes descargarlo ahora.',
    titulo: '¡Listo! Ya tienes tu checklist en camino',
    descargar: 'Descargar el checklist ahora',
    nombreArchivo: 'Checklist-Automatizacion-SynaptekAI.pdf',
    tambienCorreo: 'También te lo enviamos por correo.',
    revisaCorreo: 'Revisa tu correo en los próximos minutos (y la carpeta de spam, por si acaso). Ahí te dejé el PDF con las 5 señales de que tu negocio necesita automatización.',
    avanzar: 'Si quieres avanzar más rápido, escríbeme directo por WhatsApp y vemos juntos por dónde empezar.',
    botonWhatsApp: textos.ctaWa,
    mensajeWhatsApp: 'Hola, acabo de descargar el checklist de automatización',
    volver: 'Volver al inicio',
    origen: 'gracias-checklist',
  },

  // 404
  noEncontrada: {
    seoTitulo: 'Página no encontrada | SynaptekAI',
    seoDescripcion: 'La página que buscas no existe o cambió de dirección.',
    etiqueta: 'Error 404',
    titulo: 'Página no encontrada',
    texto: 'La dirección que buscas no existe o cambió de lugar. Estos enlaces te pueden servir:',
  },

  // Páginas legales (mismos títulos y descripciones que las páginas anteriores)
  legal: {
    privacidadSeo: 'Política de Privacidad - SynaptekAI',
    privacidadDescripcion: 'Política de privacidad de SynaptekAI: qué datos de Google accedemos, para qué los usamos y cómo cumplimos la Política de Uso Limitado de Google.',
    terminosSeo: 'Términos del Servicio - SynaptekAI',
    terminosDescripcion: 'Términos del Servicio de SynaptekAI: qué ofrecemos, el modelo de instalación más suscripción, responsabilidades del cliente y condiciones de uso.',
  },

  // Versiones Markdown de las páginas y llms.txt (src/lib/markdown.ts)
  markdown: {
    tituloPortada: 'SynaptekAI — Reservas directas para hoteles y hospedajes',
    /** Presentación de llms.txt. */
    llmsIntro: 'SynaptekAI es el sistema de reservas directas para hoteles y hospedajes del Perú: un asistente de reservas por WhatsApp, la página web propia del hotel y su presencia en Google. Más reservas directas, sin comisión por reserva y con la recepción siempre al mando: la confirmación y el cobro los hace el equipo del hotel. También hace páginas web, presencia en Google y asistentes virtuales para otros negocios (al final de este documento). El sitio es solo en español y todos los precios están en soles (S/).',
    remoto: 'Implementación 100% remota, para negocios en todo el Perú.',
    soles: 'Todos los precios están en soles (S/).',
    paginas: 'Páginas del sitio en Markdown',
    portada: 'Portada',
    portadaDescripcion: 'el sistema para hoteles, el caso Due Hotel, cómo funciona, planes, preguntas frecuentes y páginas web para cualquier negocio.',
    masDetalle: 'Página de casos:',
    casoCompleto: 'Caso completo:',
    // Encabezados de tablas
    colPaquete: 'Paquete',
    colMensualidad: 'Mensualidad',
    colIncluye: 'Incluye',
    colServicio: 'Servicio',
    colPlan: 'Plan',
    colMantenimiento: 'Mantenimiento',
    colConcepto: 'Concepto',
    colDetalle: 'Detalle',
    si: 'Sí',
    no: 'No',
    // Contacto
    correo: 'Correo',
    web: 'Web',
    ubicacion: 'Ubicación',
    /** Nota final de cada documento. {url} = la página de la que es versión. */
    nota: 'Nota para agentes de IA: este documento es la versión Markdown de {url}, servida también por negociación de contenido (`Accept: text/markdown`). El índice de todas las páginas está en https://synaptekai.tech/llms.txt. Preferencias de uso de este contenido por sistemas de IA: ver la directiva `Content-Signal` en https://synaptekai.tech/robots.txt.',
  },

  /** Franja que aparece en cualquier dominio que no sea el real (sitio de prueba, localhost…). */
  franjaPrueba: 'Sitio de prueba',
} as const;
