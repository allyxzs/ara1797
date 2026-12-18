import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { demoInput } from "../src/bracket.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  try { await fn(`http://127.0.0.1:${addr.port}`); }
  finally { server.close(); }
}

test("health, demo, bracket and 404", async () => {
  await withServer(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json() as Record<string, unknown>;
    assert.deepEqual(health, { ok: true, agente: "ara1797", porta: 17970 });

    const demo = await (await fetch(`${base}/api/demo`)).json() as Record<string, unknown>;
    assert.equal(demo.champion, "Coral SC");
    assert.equal(demo.byes, 4);

    const ok = await fetch(`${base}/api/bracket`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(demoInput()),
    });
    assert.equal(ok.status, 200);

    const bad = await fetch(`${base}/api/bracket`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ entrants: ["only"] }),
    });
    assert.equal(bad.status, 400);

    const page = await (await fetch(`${base}/`)).text();
    assert.ok(page.includes("ARA 1797"));
    assert.equal((await fetch(`${base}/nope`)).status, 404);
  });
});
