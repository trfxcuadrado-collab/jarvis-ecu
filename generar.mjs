// Inserta las mismas reglas que se prueban en Node para que la demo funcione sin servidor.
import { readFileSync, writeFileSync } from 'node:fs';
import { strictEqual, ok } from 'node:assert/strict';
const leer = nombre => readFileSync(new URL(nombre, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const fuente = ['comparador.mjs', 'casos.mjs'].map(n => leer(n).replace(/^export /gm, '')).join('\n');
const base = leer('plantilla.html');
const marcador = '/* DATOS Y REGLAS */';
ok(base.includes(marcador));
const pagina = base.replace(marcador, () => fuente);
if (process.argv.includes('--check')) {
  strictEqual(leer('index.html'), pagina, 'Ejecuta node generar.mjs para sincronizar la demo.');
  console.log('La demo incluye exactamente las reglas y los casos probados.');
} else {
  writeFileSync(new URL('index.html', import.meta.url), pagina);
}
