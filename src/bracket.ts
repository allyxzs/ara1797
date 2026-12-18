// bracket.ts — ARA 1797 Tournament Bracket Builder core.
// Seeded single-elimination brackets (standard seed order, byes for the top
// seeds when the field is not a power of two), optional group stage with
// snake seeding, circle-method round-robin fixtures and standings, then a
// knockout bracket fed by the qualifiers. Winners propagate from a results
// map keyed by match id ("R1M1", "R2M3", ...). Pure functions, no I/O.

export type Format = "single" | "groups";

export interface EntrantInput { name: string; seed?: number }
export interface GroupResult { group: string; a: string; b: string; scoreA: number; scoreB: number }

export interface TournamentInput {
  title?: string;
  format?: Format;
  entrants: (string | EntrantInput)[];
  groupSize?: number;        // groups format: teams per group (default 4)
  advancePerGroup?: number;  // groups format: qualifiers per group (default 2)
  results?: Record<string, string>; // matchId -> winner name
  groupResults?: GroupResult[];
}

export interface Slot { seed: number; name: string }
export interface Match {
  id: string; round: number; slot: number;
  a: Slot | null; b: Slot | null;
  winner: string | null; bye: boolean;
}
export interface Round { round: number; name: string; matches: Match[] }
export interface Standing {
  name: string; played: number; won: number; drawn: number; lost: number;
  gf: number; ga: number; gd: number; points: number;
}
export interface Group {
  name: string; teams: Slot[];
  fixtures: { round: number; a: string; b: string }[];
  standings: Standing[];
}
export interface Report {
  title: string; format: Format; entrants: Slot[];
  bracketSize: number; byes: number; rounds: Round[];
  groups: Group[]; qualifiers: Slot[];
  champion: string | null; matchesPlayed: number; matchesTotal: number;
  input: TournamentInput;
}

export class BracketError extends Error {}

/** Standard seeding order for a bracket of `size` (power of two):
 *  seedOrder(8) = [1,8,4,5,2,7,3,6] so 1 can only meet 2 in the final. */
export function seedOrder(size: number): number[] {
  if (size < 2 || (size & (size - 1)) !== 0)
    throw new BracketError(`bracket size must be a power of two >= 2, got ${size}`);
  let order = [1, 2];
  while (order.length < size) {
    const next: number[] = [];
    const sum = order.length * 2 + 1;
    for (const s of order) next.push(s, sum - s);
    order = next;
  }
  return order;
}

export function nextPow2(n: number): number {
  let s = 2;
  while (s < n) s *= 2;
  return s;
}

export function roundName(round: number, totalRounds: number): string {
  const fromEnd = totalRounds - round;
  if (fromEnd === 0) return "Final";
  if (fromEnd === 1) return "Semifinals";
  if (fromEnd === 2) return "Quarterfinals";
  return `Round of ${2 ** (fromEnd + 1)}`;
}

function normalizeEntrants(raw: (string | EntrantInput)[]): Slot[] {
  if (!Array.isArray(raw) || raw.length < 2 || raw.length > 128)
    throw new BracketError("entrants must list between 2 and 128 names");
  const slots: Slot[] = raw.map((e, i) =>
    typeof e === "string" ? { name: e, seed: i + 1 } : { name: e.name, seed: e.seed ?? i + 1 });
  const names = new Set<string>(); const seeds = new Set<number>();
  for (const s of slots) {
    if (!s.name || typeof s.name !== "string") throw new BracketError("every entrant needs a name");
    if (names.has(s.name)) throw new BracketError(`duplicate entrant "${s.name}"`);
    if (!Number.isInteger(s.seed) || s.seed < 1 || s.seed > slots.length)
      throw new BracketError(`seed of "${s.name}" must be 1..${slots.length}`);
    if (seeds.has(s.seed)) throw new BracketError(`duplicate seed ${s.seed}`);
    names.add(s.name); seeds.add(s.seed);
  }
  return slots.sort((x, y) => x.seed - y.seed);
}

/** Build knockout rounds for seeded slots, applying bye auto-advances and
 *  the results map. Throws when a recorded winner is not in the match. */
export function knockout(slots: Slot[], results: Record<string, string>): {
  size: number; byes: number; rounds: Round[]; champion: string | null;
  played: number; total: number;
} {
  const size = nextPow2(slots.length);
  const byes = size - slots.length;
  const order = seedOrder(size);
  const bySeed = new Map(slots.map((s) => [s.seed, s]));
  const totalRounds = Math.log2(size);
  const rounds: Round[] = [];
  let current: (Slot | null)[] = order.map((seed) => bySeed.get(seed) ?? null);
  let played = 0, total = 0;
  for (let r = 1; r <= totalRounds; r++) {
    const matches: Match[] = [];
    const next: (Slot | null)[] = [];
    for (let i = 0; i < current.length / 2; i++) {
      const a = current[2 * i], b = current[2 * i + 1];
      const id = `R${r}M${i + 1}`;
      const bye = r === 1 && (a === null) !== (b === null);
      let winner: string | null = null;
      if (bye) winner = (a ?? b)!.name;
      else if (a && b && results[id] !== undefined) {
        if (results[id] !== a.name && results[id] !== b.name)
          throw new BracketError(`result ${id}: "${results[id]}" is not playing that match (${a.name} vs ${b.name})`);
        winner = results[id];
      } else if (results[id] !== undefined && (!a || !b)) {
        throw new BracketError(`result ${id}: match is not decided yet (participants unknown)`);
      }
      if (!bye) { total++; if (winner) played++; }
      matches.push({ id, round: r, slot: i + 1, a, b, winner, bye });
      next.push(winner ? (a?.name === winner ? a : b) : null);
    }
    rounds.push({ round: r, name: roundName(r, totalRounds), matches });
    current = next;
  }
  return { size, byes, rounds, champion: current[0]?.name ?? null, played, total };
}

/** Snake seeding into groups: seeds 1..g to groups A.. , then reversed, ... */
export function snakeGroups(slots: Slot[], groupCount: number): Slot[][] {
  const groups: Slot[][] = Array.from({ length: groupCount }, () => []);
  slots.forEach((s, i) => {
    const row = Math.floor(i / groupCount), col = i % groupCount;
    groups[row % 2 === 0 ? col : groupCount - 1 - col].push(s);
  });
  return groups;
}

/** Circle-method round-robin fixtures for one group (names). */
export function roundRobin(names: string[]): { round: number; a: string; b: string }[] {
  const teams = [...names];
  if (teams.length % 2 === 1) teams.push("__bye__");
  const n = teams.length, fixtures: { round: number; a: string; b: string }[] = [];
  let ring = [...teams];
  for (let r = 1; r < n; r++) {
    for (let i = 0; i < n / 2; i++) {
      const a = ring[i], b = ring[n - 1 - i];
      if (a !== "__bye__" && b !== "__bye__") fixtures.push({ round: r, a, b });
    }
    ring = [ring[0], ring[n - 1], ...ring.slice(1, n - 1)];
  }
  return fixtures;
}

export function groupStandings(teams: Slot[], results: GroupResult[]): Standing[] {
  const table = new Map<string, Standing>(teams.map((t) => [t.name, {
    name: t.name, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0,
  }]));
  for (const r of results) {
    const A = table.get(r.a), B = table.get(r.b);
    if (!A || !B) throw new BracketError(`group result names a team outside the group: ${r.a} vs ${r.b}`);
    if (!Number.isInteger(r.scoreA) || !Number.isInteger(r.scoreB) || r.scoreA < 0 || r.scoreB < 0)
      throw new BracketError("group scores must be non-negative integers");
    A.played++; B.played++;
    A.gf += r.scoreA; A.ga += r.scoreB; B.gf += r.scoreB; B.ga += r.scoreA;
    if (r.scoreA > r.scoreB) { A.won++; B.lost++; A.points += 3; }
    else if (r.scoreA < r.scoreB) { B.won++; A.lost++; B.points += 3; }
    else { A.drawn++; B.drawn++; A.points++; B.points++; }
  }
  const seedOf = new Map(teams.map((t) => [t.name, t.seed]));
  return [...table.values()]
    .map((s) => ({ ...s, gd: s.gf - s.ga }))
    .sort((x, y) => y.points - x.points || y.gd - x.gd || y.gf - x.gf ||
      (seedOf.get(x.name)! - seedOf.get(y.name)!));
}

export function buildTournament(input: TournamentInput): Report {
  if (!input || typeof input !== "object") throw new BracketError("input must be an object");
  const format: Format = input.format ?? "single";
  if (format !== "single" && format !== "groups")
    throw new BracketError(`format must be "single" or "groups", got ${String(format)}`);
  const entrants = normalizeEntrants(input.entrants);
  const results = input.results ?? {};
  let groups: Group[] = [];
  let qualifiers: Slot[] = [];
  let knockoutSlots = entrants;

  if (format === "groups") {
    const groupSize = input.groupSize ?? 4;
    const advance = input.advancePerGroup ?? 2;
    if (!Number.isInteger(groupSize) || groupSize < 3 || groupSize > 8)
      throw new BracketError("groupSize must be an integer 3..8");
    if (entrants.length % groupSize !== 0)
      throw new BracketError(`${entrants.length} entrants do not split into groups of ${groupSize}`);
    if (!Number.isInteger(advance) || advance < 1 || advance >= groupSize)
      throw new BracketError("advancePerGroup must be 1..groupSize-1");
    const groupCount = entrants.length / groupSize;
    const grouped = snakeGroups(entrants, groupCount);
    groups = grouped.map((teams, gi) => {
      const name = String.fromCharCode(65 + gi);
      const mine = (input.groupResults ?? []).filter((r) => r.group === name);
      return {
        name, teams,
        fixtures: roundRobin(teams.map((t) => t.name)),
        standings: groupStandings(teams, mine),
      };
    });
    // Qualifier seeding: group winners first (by group), then runners-up...
    const seedOf = new Map(entrants.map((s) => [s.name, s.seed]));
    let qSeed = 1;
    for (let place = 0; place < advance; place++)
      for (const g of groups)
        qualifiers.push({ name: g.standings[place].name, seed: qSeed++ });
    void seedOf;
    knockoutSlots = qualifiers;
  }

  const ko = knockout(knockoutSlots, results);
  return {
    title: input.title ?? "Tournament", format, entrants,
    bracketSize: ko.size, byes: ko.byes, rounds: ko.rounds,
    groups, qualifiers, champion: ko.champion,
    matchesPlayed: ko.played, matchesTotal: ko.total, input,
  };
}

/** Deterministic fictional demo: 12 entrants, 4 byes, played to a champion. */
export function demoInput(): TournamentInput {
  return {
    title: "Copa Fictícia 2026",
    format: "single",
    entrants: ["Verde FC", "Azul EC", "Coral SC", "Âmbar AC", "Violeta RC", "Cinza UD",
      "Rosa Atlético", "Turquesa FC", "Bordô EC", "Oliva SC", "Marinho AC", "Dourado RC"],
    results: {
      R1M2: "Turquesa FC", R1M4: "Violeta RC", R1M6: "Oliva SC", R1M8: "Marinho AC",
      R2M1: "Verde FC", R2M2: "Âmbar AC", R2M3: "Azul EC", R2M4: "Coral SC",
      R3M1: "Verde FC", R3M2: "Coral SC", R4M1: "Coral SC",
    },
  };
}
