import { dimensionar, type Cenario, type Resultado } from "./exoesqueleto.ts";

// Cenário fictício e fixo da demonstração (offline, determinístico).
export const CENARIO_DEMO: Cenario = {
  massaUsuarioKg: 78,
  cargaKg: 18,
  tarefa: "levantar",
  assistenciaPct: 45,
  bateriaWh: 1000,
  duracaoH: 4,
};

export function resultadoDemo(): Resultado {
  return dimensionar(CENARIO_DEMO);
}

export function imprimirResultado(r: Resultado): void {
  console.log("ARA 961 — Exoesqueletos (armadura articulada no manequim da oficina)");
  console.log(r.aviso);
  console.log();
  console.log(
    `Cenário simulado: pessoa de ${r.cenario.massaUsuarioKg} kg, carga de ${r.cenario.cargaKg} kg, ` +
      `tarefa “${r.tarefaRotulo}”, assistência de ${r.cenario.assistenciaPct}%, ` +
      `bateria de ${r.cenario.bateriaWh} Wh por ${r.cenario.duracaoH} h.`,
  );
  console.log();
  console.log("Junta      bruto(N·m)  assistido(N·m)  restante(N·m)  limite(N·m)  uso%   pistão(N)");
  for (const j of r.juntas) {
    console.log(
      `${j.rotulo.padEnd(10)} ${j.torqueBrutoNm.toFixed(2).padStart(9)}  ` +
        `${j.torqueAssistidoNm.toFixed(2).padStart(13)}  ${j.torqueRestanteNm.toFixed(2).padStart(12)}  ` +
        `${String(j.limiteAssistenciaNm).padStart(10)}  ${j.usoDoLimitePct.toFixed(1).padStart(5)}  ` +
        `${String(j.forcaPistaoN).padStart(8)}${j.dentroDoLimite ? "" : "  ← ACIMA DO LIMITE"}`,
    );
  }
  console.log();
  console.log(`torque_bruto_total_nm: ${r.torqueBrutoTotalNm.toFixed(2)}`);
  console.log(`torque_assistido_total_nm: ${r.torqueAssistidoTotalNm.toFixed(2)}`);
  console.log(`torque_restante_total_nm: ${r.torqueRestanteTotalNm.toFixed(2)}`);
  console.log(`potencia_media_w: ${r.potenciaMediaW.toFixed(1)}`);
  console.log(`energia_necessaria_wh: ${r.energiaNecessariaWh.toFixed(1)}`);
  console.log(`autonomia_estimada_h: ${r.autonomiaEstimadaH.toFixed(2)}`);
  console.log(`bateria_minima_sugerida_wh: ${r.bateriaMinimaSugeridaWh}`);
  console.log(`mobilidade_estimada_pct: ${r.mobilidadeEstimadaPct.toFixed(1)}`);
  console.log(`veredito: ${r.veredito} — ${r.vereditoRotulo}`);
  for (const v of r.violacoes) console.log(`  violação: ${v}`);
  for (const a of r.alertas) console.log(`  alerta: ${a}`);
}
