import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lineasDe } from './shiki.mjs';

test('lee rangos de líneas del meta del bloque', () => {
  assert.deepEqual([...lineasDe('3,5-7')], [3, 5, 6, 7]);
  assert.deepEqual([...lineasDe(' 1 , 2 ')], [1, 2]);
  assert.deepEqual([...lineasDe(undefined)], []);
});
