// Botón "Copiar" de los mensajes para copiar de las guías (las citas de su Markdown).
// El botón sale de la plantilla de BotonesCopiar.astro: sin JavaScript no aparece.

const UN_MOMENTO = 2000;
const limpio = (nodo: Element): string => (nodo.textContent ?? '').replace(/\s+/g, ' ').trim();

/** El mensaje como se pega en WhatsApp: un salto entre bloques y las listas con su número. */
function textoDelMensaje(cita: Element): string {
  return Array.from(cita.children)
    .filter((x) => x.matches('p, ol, ul'))
    .map((x) => (x.tagName === 'P' ? limpio(x) : Array.from(x.children).map((li, i) => `${x.tagName === 'OL' ? `${i + 1}.` : '-'} ${limpio(li)}`).join('\n')))
    .join('\n');
}

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Algunos navegadores dentro de otras apps (Facebook, Instagram) no dan acceso al portapapeles.
    const campo = document.createElement('textarea');
    campo.value = texto;
    campo.readOnly = true;
    campo.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.append(campo);
    campo.select();
    // execCommand está en desuso, pero es lo único que queda ahí: de ahí el tipo a mano.
    const copiado = (document as unknown as { execCommand(orden: string): boolean }).execCommand('copy');
    campo.remove();
    return copiado;
  }
}

const plantilla = document.querySelector<HTMLTemplateElement>('#boton-copiar');
const aviso = document.querySelector<HTMLElement>('#aviso-copiar');

if (plantilla && aviso) {
  document.querySelectorAll('.guia__texto blockquote').forEach((cita) => {
    const texto = textoDelMensaje(cita);
    const boton = (plantilla.content.cloneNode(true) as DocumentFragment).querySelector('button')!;
    const rotulo = boton.querySelector<HTMLElement>('[data-rotulo]')!;
    const { copiar: normal = '', copiado = '', error = '' } = boton.dataset;
    // Para el lector de pantalla: "Copiar: Mensaje de ausencia nocturno".
    const titulo = cita.previousElementSibling?.tagName === 'P' ? limpio(cita.previousElementSibling).replace(/^\d+\.\s*/, '') : '';
    if (titulo) boton.querySelector('.solo-lectores')!.textContent = `: ${titulo}`;

    let espera = 0;
    boton.addEventListener('click', async () => {
      const bien = await copiar(texto);
      boton.focus({ preventScroll: true });
      // Para copiar a mano: todo el mensaje, sin el botón (es lo último de la cita).
      if (!bien) getSelection()?.setBaseAndExtent(cita, 0, cita, cita.childNodes.length - 1);
      rotulo.textContent = bien ? copiado : normal;
      boton.classList.toggle('es-copiado', bien);
      aviso.textContent = '';
      requestAnimationFrame(() => { aviso.textContent = bien ? copiado : error; });
      clearTimeout(espera);
      espera = window.setTimeout(() => {
        rotulo.textContent = normal;
        boton.classList.remove('es-copiado');
        aviso.textContent = '';
      }, UN_MOMENTO);
    });
    cita.append(boton);
  });
}
