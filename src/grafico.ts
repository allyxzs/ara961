import { resultadoDemo } from "./demo.ts";

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Gráfico SVG determinístico: por junta, torque bruto (aço), assistido
// (laranja de segurança) e o limite fictício (marca de latão), como a
// régua pregada na parede da oficina.
export function graficoSvg(): string {
  const r = resultadoDemo();
  const largura = 820;
  const topo = 92;
  const alturaLinha = 54;
  const altura = topo + r.juntas.length * alturaLinha + 52;
  const x0 = 190;
  const larguraMax = 470;
  const maior = Math.max(...r.juntas.map((j) => Math.max(j.torqueBrutoNm, j.limiteAssistenciaNm)), 1);
  const escala = (v: number) => (v / maior) * larguraMax;
  const linhas: string[] = [];
  linhas.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`,
    `<rect width="100%" height="100%" fill="#2b2e33"/>`,
    `<rect x="0" y="0" width="${largura}" height="10" fill="#e86a17"/>`,
    `<text x="24" y="40" font-family="Georgia,serif" font-size="21" fill="#f2ead8">ARA 961 · Torque por junta (simulação de brinquedo)</text>`,
    `<text x="24" y="62" font-family="monospace" font-size="12" fill="#cbbfa5">${escapar(r.tarefaRotulo)} · carga ${r.cenario.cargaKg} kg · assistência ${r.cenario.assistenciaPct}% · veredito: ${escapar(r.veredito)}</text>`,
    `<text x="24" y="80" font-family="monospace" font-size="11" fill="#9fb3c8">cinza = torque bruto · laranja = assistido · traço de latão = limite fictício</text>`,
  );
  r.juntas.forEach((j, i) => {
    const y = topo + i * alturaLinha;
    const wBruto = Math.max(4, escala(j.torqueBrutoNm));
    const wAssist = Math.max(4, escala(j.torqueAssistidoNm));
    const xLimite = x0 + escala(j.limiteAssistenciaNm);
    linhas.push(
      `<text x="24" y="${y + 22}" font-family="Georgia,serif" font-size="15" fill="#f2ead8">${escapar(j.rotulo)}</text>`,
      `<circle cx="168" cy="${y + 16}" r="6" fill="#111417" stroke="#c9a227" stroke-width="2"/>`,
      `<rect x="${x0}" y="${y}" width="${wBruto.toFixed(1)}" height="15" fill="#8d99a6"/>`,
      `<rect x="${x0}" y="${y + 19}" width="${wAssist.toFixed(1)}" height="15" fill="#e86a17"/>`,
      `<line x1="${xLimite.toFixed(1)}" y1="${y - 4}" x2="${xLimite.toFixed(1)}" y2="${y + 38}" stroke="#c9a227" stroke-width="3"/>`,
      `<text x="${(x0 + wBruto + 10).toFixed(1)}" y="${y + 13}" font-family="monospace" font-size="12" fill="#d7dee6">${j.torqueBrutoNm.toFixed(2)} N·m</text>`,
      `<text x="${(x0 + wAssist + 10).toFixed(1)}" y="${y + 32}" font-family="monospace" font-size="12" fill="#ffb37a">${j.torqueAssistidoNm.toFixed(2)} N·m · ${j.usoDoLimitePct.toFixed(1)}% do limite</text>`,
    );
  });
  linhas.push(
    `<text x="24" y="${altura - 18}" font-family="monospace" font-size="11" fill="#cbbfa5">autonomia simulada ${r.autonomiaEstimadaH.toFixed(2)} h · potência média ${r.potenciaMediaW.toFixed(1)} W · NÃO é equipamento real nem recomendação de uso</text>`,
    `</svg>`,
  );
  return linhas.join("\n") + "\n";
}
