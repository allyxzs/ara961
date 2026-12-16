// ARA 961 — Exoesqueletos
// Dimensionamento SIMULADO e rotulado: modelo de brinquedo, simplificado,
// para brincar com ordens de grandeza (torque por junta, carga, bateria e
// limites de segurança inventados para a simulação).
//
// ⚠ NÃO é equipamento real, NÃO é projeto de engenharia, NÃO é
// recomendação de uso, de compra ou de construção. Nenhum número daqui
// deve ser usado para projetar, vestir ou operar qualquer aparelho.

export const AVISO_SIMULACAO =
  "SIMULAÇÃO DE BRINQUEDO: dimensionamento fictício e simplificado. " +
  "Não é equipamento real, não é projeto de engenharia e não é " +
  "recomendação de uso, compra ou construção.";

export type Tarefa = "levantar" | "caminhar" | "agachar" | "subir_escada";

export interface Cenario {
  massaUsuarioKg: number;
  cargaKg: number;
  tarefa: Tarefa;
  /** Quanto do torque bruto a armadura fictícia assumiria (0–80%). */
  assistenciaPct: number;
  bateriaWh: number;
  duracaoH: number;
}

export interface JuntaResultado {
  junta: string;
  rotulo: string;
  torqueBrutoNm: number;
  torqueAssistidoNm: number;
  torqueRestanteNm: number;
  limiteAssistenciaNm: number;
  usoDoLimitePct: number;
  forcaPistaoN: number;
  dentroDoLimite: boolean;
}

export interface Resultado {
  aviso: string;
  cenario: Cenario;
  tarefaRotulo: string;
  juntas: JuntaResultado[];
  torqueBrutoTotalNm: number;
  torqueAssistidoTotalNm: number;
  torqueRestanteTotalNm: number;
  potenciaMediaW: number;
  energiaNecessariaWh: number;
  autonomiaEstimadaH: number;
  bateriaMinimaSugeridaWh: number;
  mobilidadeEstimadaPct: number;
  veredito: "dentro_dos_limites" | "atencao" | "fora_dos_limites";
  vereditoRotulo: string;
  violacoes: string[];
  alertas: string[];
}

const G = 9.81; // m/s²
const EFICIENCIA = 0.75; // transmissão fictícia
const CONSUMO_BASE_W = 15; // eletrônica fictícia
const BRACO_PISTAO_M = 0.05; // braço de alavanca fictício do pistão
const CARGA_MAXIMA_SIMULADA_KG = 40;
const ASSISTENCIA_MAXIMA_SEGURA_PCT = 70;

interface JuntaSpec {
  junta: string;
  rotulo: string;
  /** Fração da massa do usuário que “pesa” nesta junta no modelo. */
  fracaoCorporal: number;
  /** Fração da carga externa que passa por esta junta. */
  fracaoCarga: number;
  alavancaM: number;
  limiteAssistenciaNm: number;
}

const JUNTAS: JuntaSpec[] = [
  { junta: "ombro", rotulo: "Ombro", fracaoCorporal: 0.06, fracaoCarga: 0.5, alavancaM: 0.32, limiteAssistenciaNm: 55 },
  { junta: "cotovelo", rotulo: "Cotovelo", fracaoCorporal: 0.03, fracaoCarga: 0.5, alavancaM: 0.28, limiteAssistenciaNm: 40 },
  { junta: "lombar", rotulo: "Lombar", fracaoCorporal: 0.45, fracaoCarga: 1.0, alavancaM: 0.22, limiteAssistenciaNm: 110 },
  { junta: "quadril", rotulo: "Quadril", fracaoCorporal: 0.55, fracaoCarga: 0.9, alavancaM: 0.18, limiteAssistenciaNm: 100 },
  { junta: "joelho", rotulo: "Joelho", fracaoCorporal: 0.7, fracaoCarga: 0.9, alavancaM: 0.16, limiteAssistenciaNm: 95 },
  { junta: "tornozelo", rotulo: "Tornozelo", fracaoCorporal: 0.85, fracaoCarga: 0.9, alavancaM: 0.1, limiteAssistenciaNm: 65 },
];

interface TarefaSpec {
  rotulo: string;
  /** Multiplicador dinâmico simplificado sobre o torque estático. */
  fatorDinamico: number;
  /** Velocidade angular média fictícia das juntas (rad/s). */
  velocidadeAngularRadS: number;
  /** Penalidade de mobilidade da tarefa (pontos percentuais). */
  penalidadeMobilidade: number;
}

export const TAREFAS: Record<Tarefa, TarefaSpec> = {
  levantar: { rotulo: "Levantar carga do chão", fatorDinamico: 1.25, velocidadeAngularRadS: 0.45, penalidadeMobilidade: 8 },
  caminhar: { rotulo: "Caminhar com carga", fatorDinamico: 1.1, velocidadeAngularRadS: 0.9, penalidadeMobilidade: 4 },
  agachar: { rotulo: "Agachar e levantar", fatorDinamico: 1.35, velocidadeAngularRadS: 0.4, penalidadeMobilidade: 12 },
  subir_escada: { rotulo: "Subir escada com carga", fatorDinamico: 1.45, velocidadeAngularRadS: 0.6, penalidadeMobilidade: 15 },
};

function arredondar(valor: number, casas = 2): number {
  const fator = 10 ** casas;
  return Math.round(valor * fator) / fator;
}

function validar(c: Cenario): void {
  const faixas: [keyof Cenario, number, number][] = [
    ["massaUsuarioKg", 30, 200],
    ["cargaKg", 0, 120],
    ["assistenciaPct", 0, 80],
    ["bateriaWh", 10, 5000],
    ["duracaoH", 0.1, 24],
  ];
  for (const [campo, min, max] of faixas) {
    const valor = c[campo];
    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < min || valor > max) {
      throw new Error(`campo '${campo}' deve ser número entre ${min} e ${max}`);
    }
  }
  if (!(c.tarefa in TAREFAS)) {
    throw new Error(`tarefa inválida: ${String(c.tarefa)} (use ${Object.keys(TAREFAS).join(", ")})`);
  }
}

/**
 * Dimensiona a armadura fictícia para um cenário.
 *
 * Torque bruto por junta (modelo estático simplificado):
 *   τ = (fraçãoCorporal·massa + fraçãoCarga·carga) · g · alavanca · fatorDinâmico
 * A assistência é a fração pedida do torque bruto, limitada ao teto
 * fictício de cada junta. Potência média = Στ_assistido · ω / eficiência
 * + consumo base; autonomia = 85% da bateria / potência.
 */
export function dimensionar(cenario: Cenario): Resultado {
  validar(cenario);
  const tarefa = TAREFAS[cenario.tarefa];
  const fracaoAssistencia = cenario.assistenciaPct / 100;

  const juntas: JuntaResultado[] = JUNTAS.map((spec) => {
    const massaEfetivaKg =
      spec.fracaoCorporal * cenario.massaUsuarioKg + spec.fracaoCarga * cenario.cargaKg;
    const bruto = massaEfetivaKg * G * spec.alavancaM * tarefa.fatorDinamico;
    const assistidoPedido = bruto * fracaoAssistencia;
    const assistido = Math.min(assistidoPedido, spec.limiteAssistenciaNm);
    return {
      junta: spec.junta,
      rotulo: spec.rotulo,
      torqueBrutoNm: arredondar(bruto),
      torqueAssistidoNm: arredondar(assistido),
      torqueRestanteNm: arredondar(bruto - assistido),
      limiteAssistenciaNm: spec.limiteAssistenciaNm,
      usoDoLimitePct: arredondar((assistidoPedido / spec.limiteAssistenciaNm) * 100, 1),
      forcaPistaoN: arredondar(assistido / BRACO_PISTAO_M, 0),
      dentroDoLimite: assistidoPedido <= spec.limiteAssistenciaNm,
    };
  });

  const soma = (f: (j: JuntaResultado) => number) => juntas.reduce((a, j) => a + f(j), 0);
  const torqueBrutoTotalNm = arredondar(soma((j) => j.torqueBrutoNm));
  const torqueAssistidoTotalNm = arredondar(soma((j) => j.torqueAssistidoNm));
  const torqueRestanteTotalNm = arredondar(soma((j) => j.torqueRestanteNm));

  const potenciaMediaW = arredondar(
    (torqueAssistidoTotalNm * tarefa.velocidadeAngularRadS) / EFICIENCIA + CONSUMO_BASE_W,
    1,
  );
  const energiaNecessariaWh = arredondar(potenciaMediaW * cenario.duracaoH, 1);
  const autonomiaEstimadaH = arredondar((cenario.bateriaWh * 0.85) / potenciaMediaW, 2);
  const bateriaMinimaSugeridaWh = Math.ceil(energiaNecessariaWh / 0.85 / 10) * 10;

  // Mobilidade fictícia: assistência alta e carga pesada “engessam” a armadura.
  const mobilidadeEstimadaPct = arredondar(
    Math.max(
      5,
      Math.min(
        100,
        100 - tarefa.penalidadeMobilidade - cenario.assistenciaPct * 0.25 - cenario.cargaKg * 0.4,
      ),
    ),
    1,
  );

  const violacoes: string[] = [];
  const alertas: string[] = [];
  for (const j of juntas) {
    if (!j.dentroDoLimite) {
      violacoes.push(
        `${j.rotulo}: assistência pedida usa ${j.usoDoLimitePct}% do limite fictício de ${j.limiteAssistenciaNm} N·m`,
      );
    } else if (j.usoDoLimitePct >= 85) {
      alertas.push(`${j.rotulo}: perto do limite fictício (${j.usoDoLimitePct}% de ${j.limiteAssistenciaNm} N·m)`);
    }
  }
  if (cenario.cargaKg > CARGA_MAXIMA_SIMULADA_KG) {
    violacoes.push(`carga de ${cenario.cargaKg} kg acima do teto simulado de ${CARGA_MAXIMA_SIMULADA_KG} kg`);
  }
  if (cenario.assistenciaPct > ASSISTENCIA_MAXIMA_SEGURA_PCT) {
    violacoes.push(
      `assistência de ${cenario.assistenciaPct}% acima do teto simulado de ${ASSISTENCIA_MAXIMA_SEGURA_PCT}% (a pessoa precisa continuar no comando)`,
    );
  }
  if (autonomiaEstimadaH < cenario.duracaoH) {
    alertas.push(
      `bateria curta para a simulação: autonomia estimada de ${autonomiaEstimadaH} h para ${cenario.duracaoH} h pedidas (mínimo sugerido: ${bateriaMinimaSugeridaWh} Wh)`,
    );
  }
  if (mobilidadeEstimadaPct < 55) {
    alertas.push(`mobilidade estimada baixa na simulação: ${mobilidadeEstimadaPct}%`);
  }

  const veredito =
    violacoes.length > 0 ? "fora_dos_limites" : alertas.length > 0 ? "atencao" : "dentro_dos_limites";
  const vereditoRotulo =
    veredito === "fora_dos_limites"
      ? "FORA dos limites da simulação — não dimensione assim (é brinquedo, lembre)"
      : veredito === "atencao"
        ? "Atenção na simulação: há pontos para rever"
        : "Dentro dos limites fictícios da simulação";

  return {
    aviso: AVISO_SIMULACAO,
    cenario: { ...cenario },
    tarefaRotulo: tarefa.rotulo,
    juntas,
    torqueBrutoTotalNm,
    torqueAssistidoTotalNm,
    torqueRestanteTotalNm,
    potenciaMediaW,
    energiaNecessariaWh,
    autonomiaEstimadaH,
    bateriaMinimaSugeridaWh,
    mobilidadeEstimadaPct,
    veredito,
    vereditoRotulo,
    violacoes,
    alertas,
  };
}
