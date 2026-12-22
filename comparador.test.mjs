import { test } from 'node:test';
import { deepStrictEqual } from 'node:assert/strict';
import { comparar } from './comparador.mjs';
import { casos } from './casos.mjs';

for (const [indice, c] of casos.entries()) {
  test('ECU-' + String(indice + 1).padStart(2, '0') + ' | ' + c.nombre, () => {
    const resultado = comparar(c.lectura, c.referencias, c.eleccion);
    deepStrictEqual(resultado, c.objetivo);
  });
}
