// demo.ts — deterministic demo + CLI text report (EN/PT/ES).
import { buildTournament, demoInput, type Report } from "./bracket.ts";

export function executarDemo(): Report { return buildTournament(demoInput()); }

const TXT: Record<string, Record<string, string>> = {
  en: { demo: "demo, reference 2026-12-18", entrants: "entrants", bracket: "bracket",
    byes: "byes", champion: "champion", played: "matches played", bye: "bye",
    vs: "vs", tbd: "TBD", group: "Group", qualifiers: "qualifiers" },
  pt: { demo: "demo, referência 2026-12-18", entrants: "participantes", bracket: "chave",
    byes: "folgas (byes)", champion: "campeão", played: "jogos disputados", bye: "folga",
    vs: "×", tbd: "a definir", group: "Grupo", qualifiers: "classificados" },
  es: { demo: "demo, referencia 2026-12-18", entrants: "participantes", bracket: "cuadro",
    byes: "descansos (byes)", champion: "campeón", played: "partidos jugados", bye: "descanso",
    vs: "vs", tbd: "por definir", group: "Grupo", qualifiers: "clasificados" },
};

export function relatorio(r: Report, lang = "en"): string {
  const t = TXT[lang] ?? TXT.en;
  const lines: string[] = [];
  lines.push(`ARA 1797 — Tournament Bracket Builder (${t.demo})`);
  lines.push(`${r.title} · ${r.entrants.length} ${t.entrants} · ${t.bracket} ${r.bracketSize} · ${r.byes} ${t.byes}`);
  for (const g of r.groups) {
    lines.push(`${t.group} ${g.name}: ` + g.standings.map((s) => `${s.name} ${s.points}pts`).join(" · "));
  }
  if (r.qualifiers.length)
    lines.push(`${t.qualifiers}: ` + r.qualifiers.map((q) => `${q.seed}. ${q.name}`).join(", "));
  for (const round of r.rounds) {
    lines.push(`— ${round.name}`);
    for (const m of round.matches) {
      const a = m.a ? `#${m.a.seed} ${m.a.name}` : t.tbd;
      const b = m.bye ? t.bye : m.b ? `#${m.b.seed} ${m.b.name}` : t.tbd;
      const win = m.winner ? `  → ${m.winner}` : "";
      lines.push(`  ${m.id}  ${a} ${t.vs} ${b}${win}`);
    }
  }
  lines.push(`${t.played}: ${r.matchesPlayed}/${r.matchesTotal}` +
    (r.champion ? ` · ${t.champion}: ${r.champion}` : ""));
  return lines.join("\n") + "\n";
}
