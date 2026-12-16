import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { graficoSvg } from "../src/grafico.ts";
import { CENARIO_DEMO } from "../src/demo.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  if (typeof endereco === "object" && endereco) base = `http://127.0.0.1:${endereco.port}`;
});

after(() => servidor.close());

test("health responde exatamente o contrato", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara961", porta: 9610 });
});

test("página é a oficina com manequim, pistões e ressalva", async () => {
  const r = await fetch(`${base}/`);
  const html = await r.text();
  assert.equal(r.status, 200);
  assert.match(html, /Exoesqueletos/);
  assert.match(html, /manequim/i);
  assert.match(html, /pistões/i);
  assert.match(html, /SIMULAÇÃO DE BRINQUEDO/);
  assert.match(html, /Não é equipamento real/);
});

test("demo via API traz os valores conferidos", async () => {
  const r = await fetch(`${base}/api/demo`);
  const corpo = (await r.json()) as {
    torqueAssistidoTotalNm: number;
    autonomiaEstimadaH: number;
    veredito: string;
    aviso: string;
  };
  assert.equal(corpo.torqueAssistidoTotalNm, 272.87);
  assert.equal(corpo.autonomiaEstimadaH, 4.76);
  assert.equal(corpo.veredito, "dentro_dos_limites");
  assert.match(corpo.aviso, /não é recomendação de uso/i);
});

test("dimensionar via POST e erros 400/404/405", async () => {
  const r = await fetch(`${base}/api/dimensionar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...CENARIO_DEMO, cargaKg: 55 }),
  });
  assert.equal(r.status, 200);
  const corpo = (await r.json()) as { veredito: string; violacoes: string[] };
  assert.equal(corpo.veredito, "fora_dos_limites");
  assert.ok(corpo.violacoes.length > 0);

  const invalido = await fetch(`${base}/api/dimensionar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ massaUsuarioKg: 9999 }),
  });
  assert.equal(invalido.status, 400);

  const nada = await fetch(`${base}/nada`);
  assert.equal(nada.status, 404);

  const metodo = await fetch(`${base}/api/demo`, { method: "POST" });
  assert.equal(metodo.status, 405);
});

test("grafico determinístico com torques e ressalva da demo", () => {
  const a = graficoSvg();
  assert.equal(a, graficoSvg());
  assert.match(a, /<svg/);
  assert.match(a, /143\.25/);
  assert.match(a, /64\.46/);
  assert.match(a, /NÃO é equipamento real/);
});
