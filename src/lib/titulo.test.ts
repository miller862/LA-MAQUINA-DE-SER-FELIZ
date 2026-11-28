import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tituloPartes, tituloPlano } from './titulo.ts';

test('separa la frase marcada en rojo', () => {
  assert.deepEqual(tituloPartes('Un *mapa* de alquileres'), [
    { texto: 'Un ', rojo: false }, { texto: 'mapa', rojo: true }, { texto: ' de alquileres', rojo: false },
  ]);
  assert.deepEqual(tituloPartes('Sin marca'), [{ texto: 'Sin marca', rojo: false }]);
  assert.equal(tituloPlano('Un *mapa* de alquileres'), 'Un mapa de alquileres');
  assert.equal(tituloPartes('K-means y O-means')[0].texto, 'K‑means y O‑means');
});
