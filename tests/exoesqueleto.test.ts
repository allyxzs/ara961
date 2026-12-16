import { test } from "node:test";
import assert from "node:assert/strict";
import { dimensionar, AVISO_SIMULACAO, type Cenario } from "../src/exoesqueleto.ts";
import { CENARIO_DEMO, resultadoDemo } from "../src/demo.ts";

test("demo determinística com valores conferidos e aviso de simulação", () => {
  const r = resultadoDemo();
  assert.deepEqual(r, resultadoDemo());
  assert.equal(r.aviso, AVISO_SIMULACAO);
  assert.match(r.aviso, /SIMULAÇÃO DE BRINQUEDO/);
  assert.match(r.aviso, /Não é equipamento real/);
  assert.equal(r.juntas.length, 6);
  assert.equal(r.torqueBrutoTotalNm, 606.4);
  assert.equal(r.torqueAssistidoTotalNm, 272.87);
  assert.equal(r.torqueRestanteTotalNm, 333.51);
  assert.equal(r.potenciaMediaW, 178.7);
  assert.equal(r.autonomiaEstimadaH, 4.76);
  assert.equal(r.bateriaMinimaSugeridaWh, 850);
  assert.equal(r.mobilidadeEstimadaPct, 73.6);
  assert.equal(r.veredito, "dentro_dos_limites");
  assert.deepEqual(r.violacoes, []);
  assert.deepEqual(r.alertas, []);
});

test("torque por junta segue a fórmula documentada (lombar da demo)", () => {
  const lombar = resultadoDemo().juntas.find((j) => j.junta === "lombar")!;
  // (0,45·78 + 1,0·18) · 9,81 · 0,22 · 1,25 = 143,25 N·m; 45% assistido.
  assert.equal(lombar.torqueBrutoNm, 143.25);
  assert.equal(lombar.torqueAssistidoNm, 64.46);
  assert.equal(lombar.torqueRestanteNm, 78.79);
  assert.equal(lombar.usoDoLimitePct, 58.6);
  assert.equal(lombar.forcaPistaoN, 1289);
  assert.equal(lombar.dentroDoLimite, true);
});

test("mais carga e mais assistência aumentam torque e potência", () => {
  const leve = dimensionar({ ...CENARIO_DEMO, cargaKg: 0, assistenciaPct: 20 });
  const pesado = dimensionar({ ...CENARIO_DEMO, cargaKg: 30, assistenciaPct: 60 });
  assert.ok(pesado.torqueBrutoTotalNm > leve.torqueBrutoTotalNm);
  assert.ok(pesado.torqueAssistidoTotalNm > leve.torqueAssistidoTotalNm);
  assert.ok(pesado.potenciaMediaW > leve.potenciaMediaW);
  assert.ok(pesado.autonomiaEstimadaH < leve.autonomiaEstimadaH);
  assert.ok(pesado.mobilidadeEstimadaPct < leve.mobilidadeEstimadaPct);
});

test("assistência é limitada ao teto fictício de cada junta", () => {
  const r = dimensionar({ ...CENARIO_DEMO, cargaKg: 40, assistenciaPct: 80, tarefa: "subir_escada" });
  for (const j of r.juntas) assert.ok(j.torqueAssistidoNm <= j.limiteAssistenciaNm);
  assert.ok(r.juntas.some((j) => !j.dentroDoLimite));
  assert.equal(r.veredito, "fora_dos_limites");
});

test("carga e assistência acima dos tetos simulados viram violação", () => {
  const r = dimensionar({ ...CENARIO_DEMO, cargaKg: 55, assistenciaPct: 75 });
  assert.equal(r.veredito, "fora_dos_limites");
  assert.ok(r.violacoes.some((v) => v.includes("teto simulado de 40 kg")));
  assert.ok(r.violacoes.some((v) => v.includes("teto simulado de 70%")));
});

test("bateria curta gera alerta e sugere mínimo maior", () => {
  const r = dimensionar({ ...CENARIO_DEMO, bateriaWh: 300 });
  assert.equal(r.veredito, "atencao");
  assert.ok(r.autonomiaEstimadaH < r.cenario.duracaoH);
  assert.ok(r.alertas.some((a) => a.includes("bateria curta")));
  assert.ok(r.bateriaMinimaSugeridaWh > 300);
});

test("tarefas diferentes mudam fator dinâmico e mobilidade", () => {
  const caminhar = dimensionar({ ...CENARIO_DEMO, tarefa: "caminhar" });
  const escada = dimensionar({ ...CENARIO_DEMO, tarefa: "subir_escada" });
  assert.ok(escada.torqueBrutoTotalNm > caminhar.torqueBrutoTotalNm);
  assert.ok(escada.mobilidadeEstimadaPct < caminhar.mobilidadeEstimadaPct);
  assert.equal(caminhar.tarefaRotulo, "Caminhar com carga");
});

test("cenário inválido é rejeitado com erro claro", () => {
  assert.throws(() => dimensionar({ ...CENARIO_DEMO, massaUsuarioKg: 500 }), /massaUsuarioKg/);
  assert.throws(() => dimensionar({ ...CENARIO_DEMO, assistenciaPct: 95 }), /assistenciaPct/);
  assert.throws(
    () => dimensionar({ ...CENARIO_DEMO, tarefa: "voar" as Cenario["tarefa"] }),
    /tarefa inválida/,
  );
});
