/**
 * Prueba de sensibilidad. Solo cambia una copia temporal del módulo didáctico.
 * La salida esperada es un único fallo en ECU-10 seguido del borrado de la copia.
 */
import { mkdtempSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ok, strictEqual } from 'node:assert/strict';
const directorio = mkdtempSync(join(tmpdir(), 'jarvis-qa-'));
try {
  for (const nombre of ['casos.mjs', 'comparador.test.mjs']) {
    copyFileSync(new URL(nombre, import.meta.url), join(directorio, nombre));
  }
  const original = readFileSync(new URL('comparador.mjs', import.meta.url), 'utf8');
  function ejecutar(regla) {
    writeFileSync(join(directorio, 'comparador.mjs'), regla);
    const prueba = spawnSync(process.execPath, ['--test', '--test-reporter=tap', 'comparador.test.mjs'],
      {cwd: directorio,encoding:'utf8'});
    if (prueba.error) throw prueba.error;
    return prueba;
  }
  const base = ejecutar(original);
  strictEqual(base.status, 0, 'Antes de la modificación deben pasar las pruebas.');
  const alterada = original.replace('grupo.length === 1', 'grupo.length >= 1');
  ok(alterada !== original, 'La condición de selección ha cambiado. Revisa el ejercicio.');
  const control = ejecutar(alterada);
  strictEqual(control.status, 1, 'Se esperaba detectar la regresión.');
  const defectos = control.stdout.split(/\r?\n/).filter(fila => fila.startsWith('not ok '));
  strictEqual(defectos.length, 1, control.stdout);
  ok(defectos[0].includes('ECU-10'), control.stdout);
  console.log('Control correcto. Solo ECU-10 detecta la selección automática incorrecta.');
  console.log('Regla original intacta. La variante debe quedar pendiente.');
} finally {
  rmSync(directorio, {recursive:true,force:true});
}
