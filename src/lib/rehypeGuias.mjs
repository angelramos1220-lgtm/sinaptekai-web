// Ajustes al HTML de las guías (src/content/guias/*.md), en el build:
//   - los enlaces a otros sitios se abren en otra pestaña;
//   - las tablas van dentro de un contenedor con su propio desplazamiento;
//   - las casillas "[ ]" se dibujan con CSS (un <input> sin etiqueta no es accesible).
export default function rehypeGuias() {
  const recorrer = (nodo) => {
    nodo.children = (nodo.children ?? []).map((hijo) => {
      if (hijo.type !== 'element') return hijo;
      recorrer(hijo);
      const p = hijo.properties ?? {};
      if (hijo.tagName === 'a' && /^https?:/.test(p.href ?? '')) hijo.properties = { ...p, target: '_blank', rel: ['noopener'] };
      if (hijo.tagName === 'input' && p.type === 'checkbox') return { type: 'element', tagName: 'span', properties: { className: ['casilla'], ariaHidden: 'true' }, children: [] };
      if (hijo.tagName === 'table') return { type: 'element', tagName: 'div', properties: { className: ['guia__tabla'], tabIndex: 0, role: 'region', ariaLabel: 'Tabla' }, children: [hijo] };
      return hijo;
    });
  };
  return recorrer;
}
