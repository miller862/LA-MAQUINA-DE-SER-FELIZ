import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kmeans, type Punto } from './kmeans.ts';

const nube = (cx: number, cy: number): Punto[] =>
  Array.from({ length: 30 }, (_, i) => [cx + Math.cos(i) * 0.3, cy + Math.sin(i * 1.7) * 0.3]);
const puntos = [...nube(0, 0), ...nube(10, 0), ...nube(0, 10)];

test('separa tres nubes lejanas sin mezclarlas', () => {
  const { etiquetas } = kmeans(puntos, 3);
  for (let n = 0; n < 3; n++) {
    const grupo = new Set(etiquetas.slice(n * 30, n * 30 + 30));
    assert.equal(grupo.size, 1);
  }
  assert.equal(new Set(etiquetas).size, 3);
});

test('es determinista con la misma semilla y la inercia baja al subir k', () => {
  assert.deepEqual(kmeans(puntos, 3).etiquetas, kmeans(puntos, 3).etiquetas);
  assert.ok(kmeans(puntos, 3).inercia < kmeans(puntos, 2).inercia);
});
