![Jarvis · ECU comparison](jarvis.svg)

[Español](README.md) · [One-page test case in Spanish](Jarvis_pruebas_ECU.pdf) · [Adrián Turcitu Cuadrado on LinkedIn](https://www.linkedin.com/in/adriancuadrado/)

# What happens when two ECU variants look identical?

Two electronic control unit (ECU) references share a part number, software version, hardware reference and hardware index. One requires parameter version `0001`, the other `0002`. Automatically picking the first match can hide a discrepancy.

Jarvis reports ECU identification and parameter comparison (ZDC) separately. If two exact matches remain, it reports a match for identification and leaves the variant undecided.

## Run the demo offline

Choose **Code → Download ZIP**, extract the archive and open [index.html](index.html) in a browser. The interface is in Spanish.

1. In case **ECU-10**, leave **Automática** selected. The variant stays pending.
2. Select **A**, then **B**. Check how the parameter result changes.
3. Select **Simular fallo** to reproduce a regression that picks the first reference in a tie. ECU-10 detects it.
4. Select **Ejecutar pruebas** to run all 12 cases again with the original logic.

| Choice | Identification | Parameters with a reading of 0001 |
| --- | --- | --- |
| Automatic | Both references match | Pending |
| Manual A | Match | Matches 0001 |
| Manual B | Match | Differs from 0002 |

Choosing a variant requires independent evidence. Matching the observed parameter version alone would hide the issue if B were the intended reference.

## Reproduce the checks with Node.js 24

```sh
node ejemplo.mjs
node --test comparador.test.mjs
node control.mjs
node generar.mjs --check
```

The [test suite](comparador.test.mjs) checks the selected ID, selection mode, identification and ZDC result against [12 synthetic cases](casos.mjs). They cover isolated changes, missing values, unreadable references, unknown addresses, ambiguous matches and explicit manual selection.

The [mutation check](control.mjs) runs the original suite, alters a temporary copy of the comparator to pick the first match in a tie, and verifies that only ECU-10 fails. The copy is then removed. The [GitHub Actions workflow](.github/workflows/qa.yml) also checks that the offline demo embeds the tested code and data. Run `node generar.mjs` after editing the sources to rebuild it.

## Scope

A personal portfolio project by **Adrián Turcitu Cuadrado**, adapted with AI assistance. All inputs are synthetic and pre-normalised. Automated tests cover the comparison logic. XML import, user interface testing and real hardware validation are outside their scope. The demo has no connection to a vehicle. Matching fields cannot establish compatibility or authorise an update.
