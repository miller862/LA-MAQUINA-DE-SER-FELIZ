import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convertir } from './ipynb-to-md.mjs';

const nb = {
  cells: [
    { cell_type: 'markdown', metadata: { tags: ['lang:es'] }, source: ['# Hola'] },
    { cell_type: 'markdown', metadata: { tags: ['lang:en'] }, source: ['# Hello'] },
    { cell_type: 'markdown', metadata: {}, source: 'común' },
    { cell_type: 'code', metadata: { tags: ['site:hide'] }, source: 'pip install', outputs: [] },
    { cell_type: 'code', metadata: { tags: ['site:plot=datos'] }, source: ['x = 1\n', 'print(x)'],
      outputs: [{ output_type: 'stream', text: ['1\n'] }, { output_type: 'display_data', data: { 'image/png': 'iVBO' } }] },
  ],
};

test('filtra el texto por idioma y comparte el código', () => {
  const es = convertir(nb, 'es', 'demo').md;
  const en = convertir(nb, 'en', 'demo').md;
  assert.match(es, /# Hola/);
  assert.doesNotMatch(es, /# Hello/);
  assert.match(en, /# Hello/);
  assert.match(es, /común/);
  for (const md of [es, en]) {
    assert.match(md, /```python\nx = 1\nprint\(x\)\n```/);
    assert.doesNotMatch(md, /pip install/);
  }
});

test('las figuras salen a archivos y el plot interactivo las envuelve', () => {
  const { md, imagenes } = convertir(nb, 'es', 'demo');
  assert.deepEqual(imagenes, [{ archivo: '4-0.png', base64: 'iVBO' }]);
  assert.match(md, /<div class="nb-plot" data-plot="datos"><img src="\/notebooks\/demo\/4-0.png"/);
  assert.match(md, /```text\n1\n```/);
});
