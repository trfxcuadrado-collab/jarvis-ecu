// Datos ficticios. El formato interno admite referencias ya normalizadas.
const lectura = {
  address: 'DEMO-A', pn: 'REF-A', sw: '1.2', hw: 'HW-A', hi: '01',
  param: 'V77DEMO', pv: '0001'
};
const ficha = {
  address: 'DEMO-A', pn: 'REF-A', sw: '1.2', hw: 'HW-A', hi: '01',
  zdc: ['DEMO_V77DEMO_0001.xml']
};
const A = { id: 'A', ...ficha };
const B = { id: 'B', ...ficha, zdc: ['DEMO_V77DEMO_0002.xml'] };
const esperado = (estado, zdc, id = 'A', manual = false) => ({ id, manual, estado, zdc });
function caso(nombre, cambios, referencias, objetivo, eleccion = null) {
  return { nombre, lectura: { ...lectura, ...cambios }, referencias, objetivo, eleccion };
}
export const casos = [
  caso('Identificación y ZDC coinciden', {}, [A], esperado('Coincide', 'Coincide')),
  caso('Solo cambia la versión SW', { sw: '1.3' }, [A], esperado('Difiere', 'Coincide')),
  caso('Cambia el índice del mismo HW', { hi: '02' }, [A], esperado('Difiere', 'Coincide')),
  caso('Solo cambia la versión ZDC', { pv: '0002' }, [A], esperado('Coincide', 'Difiere')),
  caso('Falta el valor SW', { sw: 'NOT_AVAILABLE' }, [A], esperado('Sin dato', 'Coincide')),
  caso('Falta la versión de parámetros', { pv: '' }, [A], esperado('Coincide', 'Sin dato ODIS')),
  caso('Referencia ZDC ilegible', {}, [{ ...A, zdc: ['sin_version.xml'] }],
    esperado('Coincide', 'Sin ZDC comparable')),
  caso('Dirección sin referencia', { address: 'DEMO-X' }, [A],
    esperado('Sin entrada', 'Variante pendiente', null)),
  caso('Otra referencia de HW sin candidato único aplicable', { hw: 'HW-X' }, [A],
    esperado('Variante pendiente', 'Variante pendiente', null)),
  caso('Misma identificación y dos variantes de parámetros', {}, [A, B],
    esperado('Coincide / variante pendiente', 'Variante pendiente', null)),
  caso('Un técnico selecciona B de forma explícita', {}, [A, B],
    esperado('Coincide', 'Difiere', 'B', true), 'B'),
  caso('La coincidencia exacta prima sobre la primera fila', {}, [{ ...B, sw: '1.1' }, A],
    esperado('Coincide', 'Coincide'))
];
