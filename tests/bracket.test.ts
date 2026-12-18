import { test } from "node:test";
import assert from "node:assert/strict";
import {
  seedOrder, nextPow2, roundName, knockout, snakeGroups, roundRobin,
  groupStandings, buildTournament, demoInput, BracketError,
} from "../src/bracket.ts";
import { executarDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("standard seed order keeps 1 and 2 apart until the final", () => {
  assert.deepEqual(seedOrder(2), [1, 2]);
  assert.deepEqual(seedOrder(4), [1, 4, 2, 3]);
  assert.deepEqual(seedOrder(8), [1, 8, 4, 5, 2, 7, 3, 6]);
  assert.deepEqual(seedOrder(16), [1, 16, 8, 9, 4, 13, 5, 12, 2, 15, 7, 10, 3, 14, 6, 11]);
  assert.throws(() => seedOrder(6), BracketError);
  assert.equal(nextPow2(12), 16);
  assert.equal(nextPow2(16), 16);
  assert.equal(roundName(4, 4), "Final");
  assert.equal(roundName(1, 4), "Round of 16");
});

test("demo: 12 entrants, 4 byes, champion Coral SC", () => {
  const r = executarDemo();
  assert.equal(r.bracketSize, 16);
  assert.equal(r.byes, 4);
  assert.equal(r.rounds.length, 4);
  assert.equal(r.champion, "Coral SC");
  assert.equal(r.matchesPlayed, 11);
  assert.equal(r.matchesTotal, 11);
  const byeWinners = r.rounds[0].matches.filter((m) => m.bye).map((m) => m.winner);
  assert.deepEqual(byeWinners.sort(), ["Azul EC", "Coral SC", "Verde FC", "Âmbar AC"]);
  assert.deepEqual(demoInput().entrants.length, 12);
});

test("upsets propagate and invalid results are rejected", () => {
  const slots = ["A", "B", "C", "D"].map((name, i) => ({ name, seed: i + 1 }));
  const ko = knockout(slots, { R1M1: "D", R1M2: "C", R2M1: "C" });
  assert.equal(ko.champion, "C");
  assert.throws(() => knockout(slots, { R1M1: "B" }), BracketError); // B plays R1M2
  assert.throws(() => knockout(slots, { R2M1: "A" }), BracketError); // not decided yet
  const partial = knockout(slots, { R1M1: "A" });
  assert.equal(partial.champion, null);
  assert.equal(partial.played, 1);
  assert.equal(partial.total, 3);
});

test("snake groups and circle-method fixtures", () => {
  const slots = Array.from({ length: 16 }, (_, i) => ({ name: `T${i + 1}`, seed: i + 1 }));
  const groups = snakeGroups(slots, 4);
  assert.deepEqual(groups.map((g) => g.map((s) => s.seed)),
    [[1, 8, 9, 16], [2, 7, 10, 15], [3, 6, 11, 14], [4, 5, 12, 13]]);
  const fixtures = roundRobin(["A", "B", "C", "D"]);
  assert.equal(fixtures.length, 6);
  const pairs = new Set(fixtures.map((f) => [f.a, f.b].sort().join("-")));
  assert.equal(pairs.size, 6);
  assert.equal(roundRobin(["A", "B", "C"]).length, 3); // odd count: byes dropped
});

test("group standings: points, goal difference, seed tiebreak", () => {
  const teams = ["A", "B", "C", "D"].map((name, i) => ({ name, seed: i + 1 }));
  const table = groupStandings(teams, [
    { group: "A", a: "A", b: "B", scoreA: 2, scoreB: 0 },
    { group: "A", a: "C", b: "D", scoreA: 1, scoreB: 1 },
    { group: "A", a: "A", b: "C", scoreA: 0, scoreB: 1 },
  ]);
  assert.equal(table[0].name, "C");
  assert.equal(table[0].points, 4);
  assert.equal(table[1].name, "A");
  assert.equal(table[1].gd, 1);
  assert.throws(() => groupStandings(teams,
    [{ group: "A", a: "A", b: "Z", scoreA: 1, scoreB: 0 }]), BracketError);
});

test("groups format feeds qualifiers into the knockout", () => {
  const entrants = Array.from({ length: 16 }, (_, i) => `Team ${String(i + 1).padStart(2, "0")}`);
  const r = buildTournament({ format: "groups", entrants, groupSize: 4, advancePerGroup: 2 });
  assert.equal(r.groups.length, 4);
  assert.equal(r.qualifiers.length, 8);
  assert.equal(r.bracketSize, 8);
  assert.equal(r.byes, 0);
  // No results: standings fall back to seed order inside each group.
  assert.equal(r.qualifiers[0].name, "Team 01");
  assert.equal(r.groups[0].fixtures.length, 6);
  assert.throws(() => buildTournament({ format: "groups", entrants: entrants.slice(0, 15) }),
    BracketError);
});

test("validation", () => {
  assert.throws(() => buildTournament({ entrants: ["only"] }), BracketError);
  assert.throws(() => buildTournament({ entrants: ["A", "A"] }), BracketError);
  assert.throws(() => buildTournament({ entrants: [{ name: "A", seed: 1 }, { name: "B", seed: 1 }] }),
    BracketError);
  assert.throws(() => buildTournament({ format: "league" as never, entrants: ["A", "B"] }),
    BracketError);
});

test("grafico is deterministic and shows the champion", () => {
  const a = gerarGrafico(), b = gerarGrafico();
  assert.equal(a, b);
  assert.ok(a.includes("#f87171"));
  assert.ok(a.includes("Coral SC"));
  assert.ok(a.trimEnd().endsWith("</svg>"));
});
