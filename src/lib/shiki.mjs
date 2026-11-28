// Meta del bloque: ```py title="kmeans.py" {3,5-7}
export function lineasDe(rangos) {
  const out = new Set();
  for (const parte of (rangos ?? '').split(',')) {
    const [a, b] = parte.trim().split('-').map(Number);
    if (!a) continue;
    for (let n = a; n <= (b || a); n++) out.add(n);
  }
  return out;
}

export function transformerCodigo({ titulo, resaltar } = {}) {
  return {
    name: 'codigo-titulo-lineas',
    // Shiki corre line → code → pre → root: las líneas se resuelven en el primer `line`
    line(node, n) {
      this.lineas ??= lineasDe(resaltar ?? (this.options.meta?.__raw ?? '').match(/\{([\d,\s-]+)\}/)?.[1]);
      if (this.lineas.has(n)) this.addClassToHast(node, 'resaltada');
    },
    pre(node) {
      const t = titulo ?? (this.options.meta?.__raw ?? '').match(/title="([^"]+)"/)?.[1];
      if (t) node.properties['data-titulo'] = t;
    },
    root(node) {
      const pre = node.children[0];
      const t = pre?.properties?.['data-titulo'];
      const titulo = t ? [{ type: 'element', tagName: 'figcaption', properties: { className: ['codigo__titulo'] }, children: [{ type: 'text', value: String(t) }] }] : [];
      return { type: 'root', children: [{ type: 'element', tagName: 'figure', properties: { className: ['codigo'] }, children: [...titulo, pre] }] };
    },
  };
}
