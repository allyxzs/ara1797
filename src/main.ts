// main.ts — CLI of ARA 1797 Tournament Bracket Builder.
//   bin/ara1797 demo [--lang en|pt|es] [--json]
//   bin/ara1797 build exemplo/torneio.json [--lang ..] [--json]
//   bin/ara1797 grafico [file.svg]
//   bin/ara1797 serve
//   bin/ara1797 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { buildTournament, BracketError } from "./bracket.ts";
import { executarDemo, relatorio } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1797 · Tournament Bracket Builder ${VERSAO}
Seeded single-elimination brackets and group stages, on a bracket tree wall.

Usage:
  ./bin/ara1797 demo [--lang en|pt|es]     offline demo (12 entrants, 4 byes)
  ./bin/ara1797 demo --json                the same demo as JSON
  ./bin/ara1797 build exemplo/torneio.json build from a JSON file
  ./bin/ara1797 grafico [out.svg]          deterministic bracket chart
  ./bin/ara1797 serve                      http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1797 --version                  version

Input JSON: {"title":"Cup","format":"single","entrants":["A","B",...],
"results":{"R1M1":"A"}} or {"format":"groups","groupSize":4,
"advancePerGroup":2,"entrants":[...16 names...],"groupResults":[...]}.
Entrants are in seed order (or {"name":"A","seed":1} objects).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const lang = opcao(rest, "--lang") ?? "en";
  try {
    if (!["en", "pt", "es"].includes(lang)) throw new BracketError("--lang must be en|pt|es");
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1797 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorio(demo, lang).trimEnd());
    } else if (cmd === "build") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new BracketError("usage: ara1797 build <torneio.json> [--lang en|pt|es] [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new BracketError(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const report = buildTournament(parsed as never);
      console.log(rest.includes("--json") ? JSON.stringify(report, null, 2) : relatorio(report, lang).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      servir(PORTA_PADRAO);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
