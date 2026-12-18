# ARA 1797 — Constructor de Cuadros

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1797 demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1797 logo">

> Cuadros sembrados y fase de grupos en un muro de llaves.

ARA 1797 crea cuadros de torneo como los sortean las federaciones: orden estándar de cabezas de serie (el 1 solo puede encontrarse con el 2 en la final), descansos para los mejores cuando el número de participantes no es potencia de dos, y fase de grupos opcional con siembra serpiente, partidos de liga a una vuelta por el método del círculo y clasificación que alimenta las eliminatorias. Haz clic en un nombre del muro para avanzarlo. Local y privado: funciona solo en `127.0.0.1:17970`, solo biblioteca estándar, cero dependencias, sin telemetría.

## Qué hace

- **Eliminación simple sembrada** — 2–128 participantes en orden de cabeza de serie (o semillas explícitas); el cuadro redondea a potencia de dos y los mejores reciben los descansos.
- **Muro clic-y-avanza** — clic en un ganador y se propaga por cuartos, semifinales y final; clic otra vez para deshacer desde esa ronda. La API rechaza ganadores inválidos.
- **Fase de grupos** — la siembra serpiente equilibra los grupos, el método del círculo genera todos los partidos y la clasificación (3/1/0, diferencia de goles, goles a favor, semilla) elige a los clasificados.
- **Siembra de clasificados** — los primeros de grupo se siembran por delante de los segundos, premiando ganar el grupo.
- **Mapa de resultados** — todo el estado es un objeto JSON (`results: {"R1M2": "Turquesa FC"}`), fácil de guardar, comparar y repetir.

## Demo (datos ficticios, fecha de referencia 2026-12-18)

```text
$ ./bin/ara1797 demo
ARA 1797 — Tournament Bracket Builder (demo, reference 2026-12-18)
Copa Fictícia 2026 · 12 entrants · bracket 16 · 4 byes
— Round of 16
  R1M1  #1 Verde FC vs bye  → Verde FC
  R1M2  #8 Turquesa FC vs #9 Bordô EC  → Turquesa FC
  R1M3  #4 Âmbar AC vs bye  → Âmbar AC
  R1M4  #5 Violeta RC vs #12 Dourado RC  → Violeta RC
  R1M5  #2 Azul EC vs bye  → Azul EC
  R1M6  #7 Rosa Atlético vs #10 Oliva SC  → Oliva SC
  R1M7  #3 Coral SC vs bye  → Coral SC
  R1M8  #6 Cinza UD vs #11 Marinho AC  → Marinho AC
— Quarterfinals
  R2M1  #1 Verde FC vs #8 Turquesa FC  → Verde FC
  R2M2  #4 Âmbar AC vs #5 Violeta RC  → Âmbar AC
  R2M3  #2 Azul EC vs #10 Oliva SC  → Azul EC
  R2M4  #3 Coral SC vs #11 Marinho AC  → Coral SC
— Semifinals
  R3M1  #1 Verde FC vs #4 Âmbar AC  → Verde FC
  R3M2  #2 Azul EC vs #3 Coral SC  → Coral SC
— Final
  R4M1  #1 Verde FC vs #3 Coral SC  → Coral SC
matches played: 11/11 · champion: Coral SC
```

![Interfaz de ARA 1797](assets/print.png)

![Gráfico del árbol de llaves](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript, cero dependencias).

```sh
./bin/ara1797 demo                        # deterministic offline demo
./bin/ara1797 demo --lang pt              # CLI in Portuguese (en|pt|es)
./bin/ara1797 build exemplo/torneio.json  # groups + knockout example
./bin/ara1797 grafico > assets/grafico.svg
./bin/ara1797 serve                       # http://127.0.0.1:17970
./bin/ara1797 --version
make check                                # tests + chart diff + demo + example
```

La interfaz web es totalmente trilingüe — inglés por defecto, con selector EN/PT/ES visible y preferencia guardada en `localStorage`.

## API

| Route | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1797","porta":17970}` |
| `GET /api/demo` | Cuadro completo de la demo (JSON) |
| `POST /api/bracket` | JSON del torneo (ver `exemplo/torneio.json`) → cuadro en JSON |

## Pruebas

`make check` ejecuta la suite de pruebas Node (orden de semillas, descansos, propagación de sorpresas, grupos serpiente, partidos de liga, desempates de clasificación, grupos→eliminatorias, validación, gráfico determinístico, endpoints HTTP, paridad de diccionarios trilingües y enlaces de los README), regenera `assets/grafico.svg` y lo compara byte a byte, y luego ejecuta la demo y el ejemplo de grupos.

## Privacidad

Todo funciona en tu máquina. El servidor escucha solo en `127.0.0.1:17970`; sin peticiones externas, sin CDN, sin cuentas y sin telemetría.

## Límites honestos

Las reglas de sorteo varían por federación: este constructor implementa el sorteo sembrado clásico, grupos serpiente y clasificación 3/1/0, pero no gol de visitante, enfrentamiento directo en mini-liga, ranking de mejores terceros, doble eliminación ni sistema suizo. Revisa el reglamento de tu competición antes de publicar un sorteo.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
