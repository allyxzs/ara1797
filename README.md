# ARA 1797 — Tournament Bracket Builder

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1797 demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1797 logo">

> Seeded brackets and group stages on a bracket tree wall.

ARA 1797 builds tournament brackets the way federations draw them: standard seed order (1 can only meet 2 in the final), byes for the top seeds when the field is not a power of two, and an optional group stage with snake seeding, circle-method round-robin fixtures and standings feeding the knockout. Click a name on the wall to advance it. Local and private: it runs only on `127.0.0.1:17970`, standard library only, zero dependencies, no telemetry.

## What it does

- **Seeded single elimination** — 2–128 entrants in seed order (or explicit seeds); bracket size rounds up to a power of two and the top seeds receive the byes.
- **Click-to-advance wall** — click a winner and it propagates through quarterfinals, semifinals and final; click again to undo that round onwards. Invalid winners are rejected by the API.
- **Group stage** — snake seeding balances the groups, the circle method generates every round-robin fixture, and standings (3/1/0, goal difference, goals for, seed) pick the qualifiers.
- **Qualifier seeding** — group winners are seeded ahead of runners-up, so the knockout draw rewards winning the group.
- **Results map** — the whole state is one JSON object (`results: {"R1M2": "Turquesa FC"}`), easy to save, diff and replay.

## Demo (fictional data, reference date 2026-12-18)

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

![ARA 1797 interface](assets/print.png)

![Bracket tree chart](assets/grafico.svg)

## Run it

Requires Node.js 22+ (native TypeScript type stripping, zero dependencies).

```sh
./bin/ara1797 demo                        # deterministic offline demo
./bin/ara1797 demo --lang pt              # CLI in Portuguese (en|pt|es)
./bin/ara1797 build exemplo/torneio.json  # groups + knockout example
./bin/ara1797 grafico > assets/grafico.svg
./bin/ara1797 serve                       # http://127.0.0.1:17970
./bin/ara1797 --version
make check                                # tests + chart diff + demo + example
```

The web interface is fully trilingual — English by default, with a visible EN/PT/ES selector whose preference is saved in `localStorage`.

## API

| Route | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1797","porta":17970}` |
| `GET /api/demo` | Full demo bracket (JSON) |
| `POST /api/bracket` | Tournament JSON (see `exemplo/torneio.json`) → bracket JSON |

## Tests

`make check` runs the Node test suite (seed order, byes, upset propagation, snake groups, round-robin fixtures, standings tiebreaks, groups→knockout, validation, deterministic chart, HTTP endpoints, trilingual dictionary parity and README links), regenerates `assets/grafico.svg` and diffs it byte for byte, then runs the demo and the groups example.

## Privacy

Everything runs on your machine. The server binds only to `127.0.0.1:17970`; there are no external requests, no CDN, no accounts and no telemetry.

## Honest limits

Draw rules vary by federation: this builder implements the classic seeded draw, snake groups and 3/1/0 standings, but not away-goals, head-to-head mini-leagues, best-third-placed rankings, double elimination or Swiss rounds. Check your competition's regulations before publishing a draw.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
