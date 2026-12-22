/**
 * Jarvis. Adaptación didáctica del comparador, para datos ya normalizados.
 * Los dos resultados (identificación y ZDC) tienen significados distintos.
 * No modifica vehículos ni determina si se puede instalar software.
 */
const informado = valor => typeof valor === 'string'
  && valor.trim() !== '' && !['NULL', 'NOT_AVAILABLE'].includes(valor.trim());

const campos = ['pn', 'sw', 'hw', 'hi'];
const completo = pieza => campos.every(k => informado(pieza[k]));
const igual = (a, b) => campos.every(k => a[k] === b[k]);

function compararZdc(lectura, referencia) {
  if (!referencia) return 'Variante pendiente';
  if (!informado(lectura.param) || !informado(lectura.pv)) return 'Sin dato ODIS';
  const tokens = [...new Set(referencia.zdc)]
    .map(z => z.match(/(?:^|_)(V\d+[A-Z]+)_(\d{4})(?:_|\.)/i))
    .filter(Boolean);
  if (!tokens.length) return 'Sin ZDC comparable';
  return tokens.some(t => t[1] === lectura.param && t[2] === lectura.pv)
    ? 'Coincide' : 'Difiere';
}

export function comparar(lectura, referencias, eleccion = null) {
  const candidatas = referencias.filter(r => r.address === lectura.address);
  const exactas = candidatas.filter(r => completo(r) && igual(lectura, r));
  const mismoHw = candidatas.filter(r => informado(lectura.hw) && r.hw === lectura.hw);
  const mismoIndice = mismoHw.filter(r => informado(lectura.hi) && r.hi === lectura.hi);
  const grupo = [exactas, mismoIndice, mismoHw].find(lista => lista.length) ?? [];

  const manual = candidatas.find(r => r.id === eleccion);
  const variante = manual ?? (grupo.length === 1 ? grupo[0] : null);
  let estado;
  if (!variante) {
    if (exactas.length) estado = 'Coincide / variante pendiente';
    else estado = candidatas.length ? 'Variante pendiente' : 'Sin entrada';
  } else if (!completo(lectura) || !completo(variante)) {
    estado = 'Sin dato';
  } else {
    estado = igual(lectura, variante) ? 'Coincide' : 'Difiere';
  }
  return {
    id: variante?.id ?? null,
    manual: Boolean(manual),
    estado,
    zdc: compararZdc(lectura, variante)
  };
}
