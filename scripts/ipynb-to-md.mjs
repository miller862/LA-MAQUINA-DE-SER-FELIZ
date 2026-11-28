// notebooks/*.ipynb → src/content/notebooks/<nombre>.<lang>.md y sus figuras en public/notebooks/<nombre>/
// Tags de celda: lang:es | lang:en (texto de un idioma; sin tag va en los dos), site:hide (no se muestra),
// site:plot=<id> (la figura se reemplaza en el sitio por un gráfico interactivo; el PNG queda sin JS).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const texto = v => [].concat(v ?? []).join('');

export function convertir(nb, lang, nombre) {
  const partes = [];
  const imagenes = [];
  nb.cells.forEach((celda, n) => {
    const tags = celda.metadata?.tags ?? [];
    if (tags.includes('site:hide')) return;
    const fuente = texto(celda.source).trimEnd();
    if (celda.cell_type === 'markdown') {
      const idioma = tags.find(t => t.startsWith('lang:'))?.slice(5);
      // un nivel menos: en el sitio el h1 es el título del proyecto
      if (!idioma || idioma === lang) partes.push(fuente.replace(/^(#{1,5}) /gm, '#$1 '));
      return;
    }
    if (celda.cell_type !== 'code') return;
    partes.push('```python\n' + fuente + '\n```');
    const salidas = [];
    const imgs = [];
    for (const o of celda.outputs ?? []) {
      if (o.output_type === 'stream') salidas.push(texto(o.text));
      else if (o.output_type === 'error') salidas.push(`${o.ename}: ${o.evalue}\n`);
      else if (o.data?.['image/png']) {
        const archivo = `${n}-${imgs.length}.png`;
        imagenes.push({ archivo, base64: texto(o.data['image/png']).trim() });
        imgs.push(`<img src="/notebooks/${nombre}/${archivo}" alt="" loading="lazy" decoding="async" />`);
      } else if (o.data?.['text/plain']) salidas.push(texto(o.data['text/plain']) + '\n');
    }
    if (salidas.length) partes.push('```text\n' + salidas.join('').trimEnd() + '\n```');
    const plot = tags.find(t => t.startsWith('site:plot='))?.slice(10);
    if (plot) partes.push(`<div class="nb-plot" data-plot="${plot}">${imgs.join('')}</div>`);
    else if (imgs.length) partes.push(`<div class="nb-figura">${imgs.join('')}</div>`);
  });
  return { md: `---\nnotebook: ${nombre}\nlang: ${lang}\n---\n\n${partes.join('\n\n')}\n`, imagenes };
}

export function main(raiz) {
  const origen = join(raiz, 'notebooks');
  const destino = join(raiz, 'src/content/notebooks');
  rmSync(destino, { recursive: true, force: true });
  mkdirSync(destino, { recursive: true });
  if (!existsSync(origen)) return;
  for (const archivo of readdirSync(origen).filter(f => f.endsWith('.ipynb'))) {
    const nombre = basename(archivo, '.ipynb');
    const nb = JSON.parse(readFileSync(join(origen, archivo), 'utf8'));
    const figuras = join(raiz, 'public/notebooks', nombre);
    rmSync(figuras, { recursive: true, force: true });
    mkdirSync(figuras, { recursive: true });
    for (const lang of ['es', 'en']) {
      const { md, imagenes } = convertir(nb, lang, nombre);
      writeFileSync(join(destino, `${nombre}.${lang}.md`), md);
      for (const img of imagenes) writeFileSync(join(figuras, img.archivo), Buffer.from(img.base64, 'base64'));
    }
    console.log(`notebook ${nombre}: ES y EN generados`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(fileURLToPath(new URL('..', import.meta.url)));
