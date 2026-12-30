// Versiones Markdown de las páginas y /llms.txt, para asistentes y agentes de IA.
//
// Todo sale de src/data: las mismas frases y los mismos montos que muestra el sitio.
// Aquí solo se les da forma de Markdown. Las pocas palabras propias de estos
// documentos (encabezados de tablas, la nota final) están en
// src/data/textosPaginas.ts, bajo "markdown".
//
// Quién las publica: src/pages/index.md.ts, casos.md.ts, precios.md.ts,
// otros-negocios.md.ts, guias.md.ts, hoteles/[slug].md.ts, guias/[slug].md.ts y llms.txt.ts. nginx sirve la versión
// Markdown de una página cuando la petición llega con "Accept: text/markdown".

import { negocio } from '../data/negocio';
import { textos as t } from '../data/textos';
import { textosPaginas as tp } from '../data/textosPaginas';
import { pasos } from '../data/pasos';
import { casos, casoPorId, gruposCasos, type Caso } from '../data/casos';
import { paquetes, comparativa } from '../data/paquetes';
import { masServicios, rescateWeb } from '../data/masServicios';
import { problema, sistema, conSin, planesHotel, faqPortada, type PlanHotel } from '../data/hoteles';
import { planesWeb, renuevaWeb, notaMantenimiento } from '../data/planesWeb';
import { paginasServicio, type PaginaServicio } from '../data/paginasServicio';
import { servicioPorId } from '../data/servicios';
import { gruposPrecios } from '../data/paginaPrecios';
import { enlacesLegales } from '../data/sitio';
import { waLink } from './whatsapp';
import { rutaMarkdown } from './rutas';
import { fechaLarga, rutaGuia, type Guia } from './guias';

const m = tp.markdown;

/** URL absoluta de una ruta del sitio. */
const abs = (ruta: string): string => new URL(ruta, negocio.url).href;

const sinDosPuntos = (s: string): string => s.replace(/:$/, '');
const celda = (s: string): string => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
const tabla = (cabeceras: string[], filas: string[][]): string =>
  [`| ${cabeceras.map(celda).join(' | ')} |`, `|${cabeceras.map(() => '---').join('|')}|`, ...filas.map((f) => `| ${f.map(celda).join(' | ')} |`)].join('\n');
const lista = (items: readonly string[]): string => items.map((i) => `- ${i}`).join('\n');
/** Une bloques con una línea en blanco y deja un salto final. */
const documento = (bloques: (string | false | null | undefined)[]): string => bloques.filter(Boolean).join('\n\n') + '\n';

// ---------------------------------------------------------------- piezas comunes

/** Un caso con su texto exacto: problema, solución y, si lo tiene, resultado. */
function casoCompleto(caso: Caso, nivel: '##' | '###'): string {
  const lineas = [`- **${t.casoProblema}** ${caso.problema}`, `- **${t.casoSolucion}** ${caso.solucion}`];
  if (caso.resultado) lineas.push(`- **${t.casoResultado}** ${caso.resultado}`);
  for (const x of caso.metricas ?? []) lineas.push(`  - **${x.valor}** ${x.texto}`);
  if (caso.cierre) lineas.push(`- ${caso.cierre}`);
  if (caso.enlace) lineas.push(`- [${caso.enlace.texto.replace(/\s*→$/, '')}](${caso.enlace.url})`);
  return `${nivel} ${caso.nombre} — ${caso.chips.join(' · ')}\n\n${lineas.join('\n')}`;
}

/** Nombre de un plan con su insignia: "Reservas Directas (recomendado)". */
const nombrePlan = (p: { nombre: string; insignia?: string }): string => p.nombre + (p.insignia ? ` (${p.insignia.toLowerCase()})` : '');

/** Un plan para hoteles: título con precio y sus viñetas. */
const bloquePlanHotel = (p: PlanHotel, nivel: '###' | '####'): string[] =>
  [`${nivel} ${nombrePlan(p)} — ${p.monto} (${p.nota})`, lista(p.vinetas), p.notaPlan].filter(Boolean);

const tablaPlanesHotel = (): string =>
  tabla([m.colPlan, tp.precioTitulo, m.colIncluye], planesHotel.planes.map((p) => [nombrePlan(p), `${p.monto} (${p.nota})`, p.vinetas.join(' ')]));

const tablaComparativa = (): string =>
  tabla([t.compareFeature, ...paquetes.map((p) => p.nombre)], comparativa.map((f) => [f.caracteristica, ...f.incluye.map((si) => (si ? m.si : m.no))]));

const tablaPlanesWeb = (): string =>
  tabla([m.colPlan, `${tp.precioTitulo} (${planesWeb[0].notaPago.toLowerCase()})`, m.colMantenimiento, m.colIncluye],
    planesWeb.map((p) => [p.nombre, p.precio, p.mantenimiento.replace(/^Mantenimiento:\s*/, ''), p.incluye.join('; ')]));

const parrafoRenueva = (): string =>
  `**${renuevaWeb.nombre}** — ${renuevaWeb.precio}, ${renuevaWeb.notaPago.toLowerCase()}. ${renuevaWeb.descripcion} ${renuevaWeb.notaHosting}`;

const bloquesMasServicios = (nivel: '##' | '###'): string[] =>
  masServicios.flatMap((s) => [`${nivel} ${s.nombre} — ${s.precio}`, [s.notaPrecio, s.notaAparte].filter(Boolean).join('. ').replace(/\.\.$/, '.'), s.bajada, lista(s.vinetas), s.prueba]).filter(Boolean);

const bloquesPaquetes = (nivel: '###' | '####'): string[] => [
  ...paquetes.flatMap((pk) => [`${nivel} ${nombrePlan(pk)} — ${t.pkgDesde} ${pk.instalacion} · ${pk.mensual}`, lista(pk.vinetas)]),
  `${nivel} ${tp.comparativaTitulo}`,
  tablaComparativa(),
  t.pkgPriceNote,
];

function contacto(mensajeWhatsApp: string): string {
  return [
    `## ${t.footContact}`,
    '',
    `- WhatsApp: [${negocio.whatsapp.visible}](${waLink(mensajeWhatsApp)})`,
    `- ${m.correo}: ${negocio.correo}`,
    `- ${m.web}: ${abs('/')}`,
    `- ${m.ubicacion}: ${negocio.ubicacion.ciudad}, ${negocio.ubicacion.paisNombre}`,
    `- ${t.footSocialFb}: ${negocio.redes.facebook}`,
    `- ${t.footSocialIg}: ${negocio.redes.instagram}`,
  ].join('\n');
}

/** Nota final de cada documento: de qué página es versión y dónde están las demás. */
const notaAgentes = (ruta: string): string => `---\n\n${m.nota.replace('{url}', abs(ruta))}`;

/** Una guía en una lista: título, enlace a su Markdown y descripción. */
const lineaGuia = (g: Guia): string => `[${g.data.titulo}](${abs(rutaMarkdown(rutaGuia(g)))}): ${g.data.seo.descripcion}`;

/** Índice de páginas con versión Markdown (para la portada y llms.txt). Hoteles primero. */
function indicePaginas(guias: Guia[]): string {
  return lista([
    `[${m.portada}](${abs('/index.md')}): ${m.portadaDescripcion}`,
    ...paginasServicio.map((p) => `[${p.titulo}](${abs(rutaMarkdown(p.ruta))}): ${p.bajada}`),
    `[${tp.casos.etiqueta}](${abs('/casos.md')}): ${t.casosTitle}.`,
    `[${tp.menuPrecios}](${abs('/precios.md')}): ${tp.precios.titulo}.`,
    `[${tp.guias.etiqueta}](${abs('/guias.md')}): ${tp.guias.bajada}`,
    ...guias.map(lineaGuia),
    `[${tp.otrosNegocios.etiqueta}](${abs('/otros-negocios.md')}): ${tp.otrosNegocios.bajada}`,
  ]);
}

// ---------------------------------------------------------------- portada

export function markdownPortada(guias: Guia[]): string {
  const due = casoPorId('due-hotel');
  return documento([
    `# ${m.tituloPortada}`,
    `**${t.heroT1} ${t.heroT2}.** ${t.heroSub}`,
    `${t.trust1} · ${t.trust2} · ${t.trust3}.`,

    `## ${problema.titulo}`,
    lista(problema.tarjetas.map((x) => `**${x.titulo}** ${x.texto}`)),

    `## ${sistema.titulo}`,
    sistema.bajada,
    ...sistema.modulos.flatMap((mod) => [`### ${mod.numero}. ${mod.nombre}${mod.detalle ? ` (${mod.detalle.toLowerCase()})` : ''}`, lista(mod.vinetas)]),

    `## ${t.casoLabel}: ${due.nombre}`,
    casoCompleto(due, '###'),
    `${sinDosPuntos(m.casoCompleto)}: ${abs(`/casos#${due.id}`)}`,

    `## ${conSin.titulo}`,
    tabla([...conSin.columnas], conSin.filas),

    `## ${t.navHow}: ${t.howTitle.charAt(0).toLowerCase()}${t.howTitle.slice(1)}`,
    pasos.map((p, i) => `${i + 1}. **${p.duracion}** — ${p.titulo}. ${p.texto}`).join('\n'),

    `## ${planesHotel.titulo}`,
    tablaPlanesHotel(),
    lista([planesHotel.notaSistema, planesHotel.notaWeb, planesHotel.notaGoogle]),

    `## ${t.webPortadaTitulo}`,
    t.webSub,
    tablaPlanesWeb(),
    notaMantenimiento,
    parrafoRenueva(),
    `**${rescateWeb.nombre}** — ${rescateWeb.precio}, ${rescateWeb.notaPago.toLowerCase()}. ${rescateWeb.texto}`,
    `${t.webVerOtros.replace(/\s*→$/, '')}: ${abs('/otros-negocios')}`,

    `## ${tp.faqTitulo}`,
    ...faqPortada.map((f) => `### ${f.pregunta}\n\n${f.respuesta}`),

    `## ${m.paginas}`,
    indicePaginas(guias),

    contacto(t.hotelWaMsg),
    notaAgentes('/'),
  ]);
}

// ---------------------------------------------------------------- páginas de los módulos

export function markdownServicio(p: PaginaServicio, guias: Guia[]): string {
  const enUso = p.enUso.map((id) => casoPorId(id));
  return documento([
    `# ${p.titulo}`,
    p.bajada,

    `## ${tp.incluyeTitulo}`,
    ...p.incluye.flatMap((bloque) => [bloque.titulo && `### ${bloque.titulo}`, bloque.texto, lista(bloque.vinetas)]),

    `## ${tp.precioTitulo}`,
    ...p.planes.flatMap((plan) => bloquePlanHotel(plan, '###')),
    ...p.notasPrecio,

    enUso.length > 0 && `## ${tp.enUsoTitulo}`,
    ...enUso.map((c) =>
      [
        `### ${c.nombre} — ${c.chips.join(' · ')}`,
        '',
        c.resultado ? `**${t.casoResultado}** ${c.resultado}` : `**${t.casoSolucion}** ${c.solucion}`,
        ...(c.metricas ?? []).map((x) => `- **${x.valor}** ${x.texto}`),
        ...(c.cierre ? ['', c.cierre] : []),
        '',
        `${sinDosPuntos(m.casoCompleto)}: ${abs(`/casos#${c.id}`)}`,
      ].join('\n'),
    ),

    `## ${tp.faqTitulo}`,
    ...p.faqs.map((f) => `### ${f.pregunta}\n\n${f.respuesta}`),

    ...guias.filter((g) => g.data.servicio === p.slug).map((g) => `${tp.guias.relacionada} [${g.data.titulo}](${abs(rutaGuia(g))})`),

    contacto(p.mensajeWhatsApp),
    notaAgentes(p.ruta),
  ]);
}

// ---------------------------------------------------------------- casos, precios y otros negocios

export function markdownCasos(): string {
  return documento([
    `# ${t.casosTitle}`,
    ...gruposCasos.flatMap((g) => [`## ${g.titulo}`, ...casos.filter((c) => c.grupo === g.id).map((c) => casoCompleto(c, '###'))]),
    contacto(t.casosWaMsg),
    notaAgentes('/casos'),
  ]);
}

export function markdownPrecios(): string {
  const x = tp.precios;
  return documento([
    `# ${x.titulo}`,
    x.bajada,
    ...gruposPrecios.flatMap((g) => [
      `## ${g.etiqueta}: ${g.titulo}`,
      g.bajada,
      tabla(
        [m.colConcepto, tp.precioTitulo, m.colDetalle],
        g.filas.map((f) => [f.concepto + (f.detalle ? ` (${f.detalle.toLowerCase()})` : ''), f.monto, f.nota ?? '']),
      ),
      g.notas.length > 0 && lista(g.notas),
    ]),
    contacto(x.mensajeWhatsApp),
    notaAgentes('/precios'),
  ]);
}

export function markdownOtrosNegocios(): string {
  const x = tp.otrosNegocios;
  return documento([
    `# ${x.titulo}`,
    x.bajada,

    `## ${x.web}`,
    t.webSub,
    tablaPlanesWeb(),
    notaMantenimiento,
    parrafoRenueva(),
    casoCompleto(casoPorId('fundacion'), '###'),

    ...bloquesMasServicios('##'),

    `## ${x.automatizacion}`,
    servicioPorId('automatizacion').descripcion,
    ...bloquesPaquetes('###'),

    `## ${x.caso}`,
    casoCompleto(casoPorId('aquamatic'), '###'),

    contacto(x.mensajeWhatsApp),
    notaAgentes('/otros-negocios'),
  ]);
}

// ---------------------------------------------------------------- guías

export function markdownIndiceGuias(guias: Guia[]): string {
  return documento([`# ${tp.guias.titulo}`, tp.guias.bajada, lista(guias.map(lineaGuia)), contacto(t.hotelWaMsg), notaAgentes('/guias')]);
}

export function markdownGuia(guia: Guia, relacionadas: Guia[]): string {
  const d = guia.data;
  const g = tp.guias;
  // El texto ya es Markdown: solo se vuelven absolutos los enlaces a otras páginas del sitio.
  const cuerpo = (guia.body ?? '').trim().replace(/\r\n/g, '\n').replace(/\]\((\/[^)]*)\)/g, (_, ruta: string) => `](${abs(ruta)})`);
  return documento([
    `# ${d.titulo}`,
    `${g.por} ${negocio.autor.nombre}, ${negocio.autor.cargo}. ${g.publicado} ${fechaLarga(d.publicado)} · ${g.actualizado} ${fechaLarga(d.actualizado)}.`,
    `**${g.respuestaCorta}** ${d.respuestaCorta}`,
    cuerpo,
    `## ${tp.faqTitulo}`,
    ...d.faqs.map((f) => `### ${f.pregunta}\n\n${f.respuesta}${f.enlace ? ` [${f.enlace.texto}](${f.enlace.url})` : ''}`),
    `## ${g.sigueLeyendo}`,
    lista([...relacionadas.map((r) => `[${r.data.titulo}](${abs(rutaGuia(r))})`), `[${d.masInformacion.texto}](${abs(d.masInformacion.href)})`]),
    `## ${g.fuentes}`,
    lista(d.fuentes.map((f) => `${f.texto}: ${f.url}`)),
    `${g.consultadas} ${fechaLarga(d.actualizado)}.`,
    contacto(d.cierre.mensajeWhatsApp),
    notaAgentes(rutaGuia(guia)),
  ]);
}

// ---------------------------------------------------------------- llms.txt

export function llmsTxt(guias: Guia[]): string {
  const x = tp.otrosNegocios;
  const due = casoPorId('due-hotel');
  return documento([
    `# ${negocio.nombre}`,
    `> ${negocio.descripcion}`,
    m.llmsIntro,

    `## ${m.paginas}`,
    indicePaginas(guias),

    `## ${sistema.titulo}`,
    sistema.bajada,
    sistema.modulos.map((mod) => [`- ${mod.nombre}${mod.detalle ? ` (${mod.detalle.toLowerCase()})` : ''}:`, ...mod.vinetas.map((v) => `  - ${v}`)].join('\n')).join('\n'),

    `## ${planesHotel.titulo}`,
    planesHotel.planes.map((p) => [`- ${nombrePlan(p)}: ${p.monto} (${p.nota}).`, ...p.vinetas.map((v) => `  - ${v}`)].join('\n')).join('\n'),
    lista([planesHotel.notaSistema, planesHotel.notaWeb, planesHotel.notaGoogle]),

    `## ${t.navHow}: ${t.howTitle.charAt(0).toLowerCase()}${t.howTitle.slice(1)}`,
    lista([m.remoto, ...pasos.map((p) => `${p.duracion}: ${p.titulo}. ${p.texto}`)]),

    `## ${t.casoLabel}`,
    casoCompleto(due, '###'),

    `## ${tp.faqTitulo}`,
    lista(faqPortada.map((f) => `**${f.pregunta}** ${f.respuesta}`)),

    `## ${x.titulo}`,
    x.bajada,
    `### ${x.web}`,
    lista([
      ...planesWeb.map((p) => `${p.nombre}: ${p.precio}, ${p.notaPago.toLowerCase()}. ${p.mantenimiento}. ${p.incluye.join('; ')}.`),
      `${renuevaWeb.nombre}: ${renuevaWeb.precio}, ${renuevaWeb.notaPago.toLowerCase()}. ${renuevaWeb.descripcion} ${renuevaWeb.notaHosting}`,
    ]),
    notaMantenimiento,
    `### ${t.addonsLabel}`,
    `${t.addonsTitle}.`,
    masServicios.map((s) => [`- ${s.nombre}: ${s.precio}. ${s.notaPrecio}. ${s.notaAparte ? s.notaAparte + ' ' : ''}${s.bajada}`, ...s.vinetas.map((v) => `  - ${v}`)].join('\n')).join('\n'),
    `### ${x.automatizacion}`,
    servicioPorId('automatizacion').descripcion,
    paquetes.map((p) => [`- ${nombrePlan(p)}: ${t.pkgDesde.toLowerCase()} ${p.instalacion} (${t.pkgInstallWord.toLowerCase()}) · ${p.mensual}.`, ...p.vinetas.map((v) => `  - ${v}`)].join('\n')).join('\n'),
    t.pkgPriceNote,
    ...casos.filter((c) => c.grupo === 'otros').map((c) => casoCompleto(c, '###')),

    `## ${t.footContact}`,
    lista([
      `WhatsApp: ${negocio.whatsapp.visible} (https://wa.me/${negocio.whatsapp.numero})`,
      `${m.correo}: ${negocio.correo}`,
      `${m.ubicacion}: ${negocio.ubicacion.ciudad}, ${negocio.ubicacion.paisNombre}`,
      `${t.footSocialFb}: ${negocio.redes.facebook}`,
      `${t.footSocialIg}: ${negocio.redes.instagram}`,
      ...enlacesLegales.map((e) => `${e.texto}: ${abs(e.href)}`),
    ]),
  ]);
}

/** Respuesta de un endpoint de texto (Markdown o texto plano), siempre en UTF-8. */
export const respuestaTexto = (cuerpo: string, tipo: 'text/markdown' | 'text/plain' | 'application/xml'): Response =>
  new Response(cuerpo, { headers: { 'Content-Type': `${tipo}; charset=utf-8` } });
