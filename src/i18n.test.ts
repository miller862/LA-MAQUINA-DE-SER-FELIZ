import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localizedPath } from './i18n.ts';

test('traduce el primer segmento entre idiomas', () => {
  assert.equal(localizedPath('en', '/proyectos/codificador'), '/en/works/codificador');
  assert.equal(localizedPath('es', '/en/works/codificador'), '/proyectos/codificador');
  assert.equal(localizedPath('es', '/en/about'), '/sobre-mi');
  assert.equal(localizedPath('en', '/contacto'), '/en/contact');
  assert.equal(localizedPath('en', '/blog/rituales'), '/en/blog/rituales');
});

test('la home cambia de idioma', () => {
  assert.equal(localizedPath('es', '/en'), '/');
  assert.equal(localizedPath('es', '/en/'), '/');
  assert.equal(localizedPath('en', '/'), '/en/');
});

test('no recorta rutas que empiezan con "es" o "en"', () => {
  assert.equal(localizedPath('en', '/estadistica'), '/en/estadistica');
  assert.equal(localizedPath('es', '/entrevistas'), '/entrevistas');
});
