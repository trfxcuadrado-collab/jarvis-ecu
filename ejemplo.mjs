import { casos } from './casos.mjs';
import { comparar } from './comparador.mjs';

const ejemplo = casos[9];
console.log('Jarvis | Dos variantes con la misma identificación');
console.log('Lectura simulada', ejemplo.lectura);
console.table(ejemplo.referencias.map(({id,sw,hw,hi,zdc}) => ({
  variante:id, sw, hw, indice:hi, zdc:zdc[0]
})));
console.table([null,'A','B'].map(eleccion => ({
  seleccion: eleccion ?? 'Automática', ...comparar(ejemplo.lectura, ejemplo.referencias, eleccion)
})));
console.log('La selección manual requiere evidencia externa. La coincidencia de campos no certifica compatibilidad.');
