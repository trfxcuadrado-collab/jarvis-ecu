![Jarvis · Pruebas de comparación de centralitas](jarvis.svg)

[English](README.en.md) · [Caso ECU-10 en PDF](Jarvis_pruebas_ECU.pdf) · [Adrián Turcitu Cuadrado en LinkedIn](https://www.linkedin.com/in/adriancuadrado/)

# ¿Qué pasa cuando dos variantes de una ECU parecen iguales?

Dos referencias de una centralita tienen el mismo número de pieza, software, hardware e índice de hardware. Una requiere la versión de parámetros `0001` y la otra, `0002`. Si el comparador elige siempre la primera, puede dar por buena una configuración incorrecta.

**Jarvis separa la identificación de la centralita de la comparación de parámetros (ZDC).** Cuando hay un empate, conserva el resultado de identificación y deja la variante pendiente de revisión.

## Prueba la demo en un minuto

Descarga el repositorio con **Code → Download ZIP**, descomprímelo y abre [index.html](index.html) en tu navegador. Funciona sin conexión y sin instalar paquetes.

1. Abre **ECU-10** y deja la selección en **Automática**. Comprueba que la decisión queda pendiente.
2. Elige **A** y después **B**. Solo cambia el resultado de los parámetros.
3. Pulsa **Simular fallo** para forzar la selección de la primera referencia. ECU-10 detecta el error.
4. Pulsa **Ejecutar pruebas** para recuperar el comportamiento normal. Puedes imprimir la comparación del caso seleccionado.

| Selección | Identificación | ZDC para una lectura 0001 | Decisión |
| --- | --- | --- | --- |
| Automática | Coincide con ambas | Pendiente | Hace falta saber qué variante aplica |
| Manual A | Coincide | Coincide con 0001 | Verificar el motivo para elegir A |
| Manual B | Coincide | Difiere de 0002 | Registrar la discrepancia |

La selección manual exige una referencia independiente. Elegir A solo porque coincide con la lectura ocultaría el error si la variante correcta fuera B.

## Cómo se comprueba

Cada caso verifica cuatro valores mediante una comparación exacta del resultado con el esperado. Se comprueban la variante elegida, el origen de la selección, la identificación y los parámetros.

| Casos | Condición que se pone a prueba |
| --- | --- |
| ECU-01 a ECU-04 | Coincidencia completa y cambios aislados de software, índice de hardware o ZDC |
| ECU-05 a ECU-07 | Datos ausentes o referencia de parámetros ilegible |
| ECU-08 y ECU-09 | Dirección desconocida o hardware sin candidato aplicable |
| ECU-10 a ECU-12 | Empate, decisión manual y prioridad de una coincidencia exacta frente al orden de la lista |

### Reproducir con Node.js 24

```sh
node ejemplo.mjs
node --test comparador.test.mjs
node control.mjs
node generar.mjs --check
```

- [ejemplo.mjs](ejemplo.mjs) muestra las tres decisiones del caso ECU-10.
- [comparador.test.mjs](comparador.test.mjs) ejecuta los [12 casos sintéticos](casos.mjs) contra el [comparador](comparador.mjs). En la ejecución de referencia pasaron los 12.
- [control.mjs](control.mjs) cambia la regla de selección en una copia temporal. El control solo pasa si la versión original supera las pruebas y la alterada falla exclusivamente en ECU-10. La copia se elimina al terminar.
- [generar.mjs](generar.mjs) integra el comparador y los casos en [plantilla.html](plantilla.html). Tras editar los archivos de origen, usa `node generar.mjs` para regenerar la demo. La opción `--check` comprueba que está actualizada.

El [flujo de GitHub Actions](.github/workflows/qa.yml) está configurado para ejecutar las comprobaciones en cada envío de cambios y solicitud de integración. También admite ejecución manual.

## Alcance

Proyecto personal de **Adrián Turcitu Cuadrado**. Esta versión de portafolio, preparada con asistencia de IA, reproduce la lógica de decisión con datos ficticios ya normalizados. La batería de pruebas cubre el comparador. La importación de XML, la interfaz y el funcionamiento sobre hardware real quedan fuera de esas pruebas.

El proyecto funciona sin conexión a vehículos. Una coincidencia de campos no certifica compatibilidad ni autoriza una actualización.
