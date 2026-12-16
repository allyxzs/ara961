// Página web: a oficina do exoesqueleto — armadura articulada vestida num
// manequim sobre cavalete, pistões cromados, parede de pegboard com
// ferramentas, faixa zebrada no chão e a prancheta de especificações.
// Tudo desenhado à mão em CSS/SVG, fontes do sistema, zero CDN.
export const PAGINA_HTML = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 961 — Exoesqueletos (oficina da armadura)</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: Georgia, "Times New Roman", serif; color:#26221a;
    background:
      radial-gradient(circle, #00000022 1.6px, transparent 1.7px) 0 0/26px 26px,
      linear-gradient(#6d5b43, #57482f 62%, #3c3a36 62.2%, #2e2c29);
    min-height:100vh; }
  header { max-width:1180px; margin:22px auto 0; padding:0 18px; }
  .placa { background:linear-gradient(#3a3f46,#262a30); color:#f2ead8; border:3px solid #14161a;
    border-radius:8px; padding:18px 54px; position:relative; text-align:center;
    box-shadow:0 10px 24px #0008, inset 0 1px 0 #ffffff33; }
  .placa::before,.placa::after { content:""; position:absolute; top:14px; width:14px; height:14px;
    border-radius:50%; background:radial-gradient(circle at 35% 30%, #ffe9a8, #c9a227 60%, #6e5510); }
  .placa::before{left:16px}.placa::after{right:16px}
  h1 { margin:0; font-size:34px; letter-spacing:3px; text-transform:uppercase; }
  h1 .laranja { color:#ff8b3d; }
  .slogan { margin:6px 0 0; font-style:italic; color:#d8cdb2; }
  .aviso { max-width:1180px; margin:16px auto 0; padding:0 18px; }
  .aviso div { background:#f7d154; border:3px solid #26221a; border-radius:6px; padding:12px 16px;
    font-family:ui-monospace, Menlo, monospace; font-size:14px; line-height:1.5;
    background-image:repeating-linear-gradient(-45deg,#f7d154 0 22px,#f2c93c 22px 44px); }
  main { max-width:1180px; margin:18px auto 34px; padding:0 18px; display:grid;
    grid-template-columns:minmax(320px,5fr) minmax(360px,6fr); gap:22px; align-items:start; }
  @media (max-width:880px){ main{grid-template-columns:1fr} }
  .palco { background:linear-gradient(#4b4234,#3a332a); border:3px solid #1d1a15; border-radius:10px;
    box-shadow:0 14px 30px #0009; overflow:hidden; }
  .palco svg { display:block; width:100%; height:auto; }
  .legenda { font-family:ui-monospace, Menlo, monospace; font-size:12.5px; color:#e6dcc2;
    padding:10px 14px; border-top:2px dashed #c9a22788; line-height:1.55; }
  .prancheta { background:#efe6cf; border:3px solid #4a3820; border-radius:6px 6px 12px 12px;
    box-shadow:0 14px 30px #0009; padding:44px 22px 20px; position:relative;
    background-image:repeating-linear-gradient(#efe6cf 0 27px,#e2d5b4 27px 28px); }
  .presilha { position:absolute; top:-14px; left:50%; transform:translateX(-50%); width:170px; height:38px;
    background:linear-gradient(#c8ccd2,#7d848d); border:3px solid #33373d; border-radius:8px;
    box-shadow:0 4px 8px #0007; }
  .presilha::after { content:""; position:absolute; left:50%; top:7px; transform:translateX(-50%);
    width:54px; height:14px; border:3px solid #33373d; border-radius:8px; background:#efe6cf; }
  h2 { margin:0 0 4px; font-size:21px; letter-spacing:1px; text-transform:uppercase; }
  .sub { margin:0 0 14px; font-style:italic; color:#5c4d33; }
  label { display:block; font-family:ui-monospace, Menlo, monospace; font-size:13px; margin:12px 0 4px; }
  label output { float:right; font-weight:bold; color:#b34a08; }
  input[type=range] { width:100%; accent-color:#e86a17; height:26px; }
  select { width:100%; padding:9px; font:inherit; background:#fffaf0; border:2px solid #4a3820; border-radius:6px; }
  button { margin-top:16px; width:100%; padding:13px; font:inherit; font-weight:bold; letter-spacing:2px;
    text-transform:uppercase; color:#fff7e8; background:linear-gradient(#f07c22,#c2540c);
    border:3px solid #5e2c05; border-radius:8px; cursor:pointer; box-shadow:0 5px 0 #5e2c05; }
  button:active { transform:translateY(3px); box-shadow:0 2px 0 #5e2c05; }
  .carimbo { margin:20px auto 4px; width:fit-content; max-width:100%; text-align:center;
    font-family:ui-monospace, Menlo, monospace; font-weight:bold; letter-spacing:1px;
    border:4px double currentColor; border-radius:8px; padding:10px 16px; transform:rotate(-2deg);
    color:#2e6b34; background:#ffffff55; }
  .carimbo.atencao { color:#9a6a00; } .carimbo.fora { color:#a51f1f; }
  .medidores { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-top:16px;
    font-family:ui-monospace, Menlo, monospace; font-size:12.5px; }
  .tubo { height:18px; border:2px solid #4a3820; border-radius:9px; background:#d9cba6; overflow:hidden; }
  .tubo i { display:block; height:100%; width:0; background:repeating-linear-gradient(-45deg,#e86a17 0 10px,#c2540c 10px 20px);
    transition:width .5s ease; }
  table { width:100%; border-collapse:collapse; margin-top:18px; font-family:ui-monospace, Menlo, monospace; font-size:12.5px; }
  th,td { padding:6px 5px; border-bottom:1px solid #b7a67f; text-align:right; }
  th:first-child,td:first-child { text-align:left; }
  .barra { height:9px; background:#d9cba6; border:1px solid #8a764f; border-radius:5px; min-width:70px; }
  .barra i { display:block; height:100%; background:#e86a17; border-radius:4px; }
  .barra i.estourou { background:#a51f1f; }
  ul.recados { margin:12px 0 0; padding-left:20px; line-height:1.55; }
  .erro { color:#a51f1f; font-weight:bold; }
  footer { max-width:1180px; margin:0 auto 30px; padding:0 18px; color:#e6dcc2;
    font-family:ui-monospace, Menlo, monospace; font-size:12.5px; line-height:1.6; }
</style>
</head>
<body>
<header>
  <div class="placa">
    <h1>ARA 961 · <span class="laranja">Exoesqueletos</span></h1>
    <p class="slogan">Força e mobilidade ampliadas — na prancheta da oficina, com pistões e limites.</p>
  </div>
</header>
<div class="aviso"><div><strong>⚠ SIMULAÇÃO DE BRINQUEDO:</strong> dimensionamento fictício e
simplificado, só para brincar com ordens de grandeza. <strong>Não é equipamento real, não é
projeto de engenharia e não é recomendação de uso, compra ou construção.</strong>
Nenhum número desta página deve ser usado para projetar, vestir ou operar aparelho algum.</div></div>
<main>
  <section class="palco" aria-label="Armadura articulada no manequim da oficina">
    <svg viewBox="0 0 520 620" role="img" aria-label="Manequim de oficina vestindo armadura articulada com pistões, segurando um engradado">
      <!-- parede de pegboard e ferramentas penduradas -->
      <rect width="520" height="500" fill="#5d4c36"/>
      <g fill="#00000033"><circle cx="40" cy="40" r="3"/><circle cx="90" cy="40" r="3"/><circle cx="140" cy="40" r="3"/><circle cx="390" cy="40" r="3"/><circle cx="440" cy="40" r="3"/><circle cx="490" cy="40" r="3"/><circle cx="40" cy="110" r="3"/><circle cx="490" cy="110" r="3"/><circle cx="40" cy="180" r="3"/><circle cx="490" cy="180" r="3"/></g>
      <g stroke="#2b2e33" stroke-width="7" stroke-linecap="round"><path d="M52 66 v64"/><path d="M38 130 h28"/></g>
      <circle cx="52" cy="56" r="11" fill="none" stroke="#c9a227" stroke-width="6"/>
      <g stroke="#2b2e33" stroke-width="6" stroke-linecap="round"><path d="M468 66 l-16 54"/><path d="M468 66 l16 54"/></g>
      <rect x="452" y="120" width="32" height="12" fill="#e86a17"/>
      <!-- chão de concreto com faixa zebrada -->
      <rect y="500" width="520" height="120" fill="#33312e"/>
      <g><rect y="500" width="520" height="18" fill="#f7d154"/>
      <path d="M0 518 L26 500 h26 L26 518Z M78 518 L104 500 h26 L104 518Z M156 518 L182 500 h26 L182 518Z M234 518 L260 500 h26 L260 518Z M312 518 L338 500 h26 L338 518Z M390 518 L416 500 h26 L416 518Z M468 518 L494 500 h26 L494 518Z" fill="#26221a"/></g>
      <!-- cavalete do manequim -->
      <path d="M250 470 L196 556 M250 470 L306 556 M250 470 V556" stroke="#1d1a15" stroke-width="10" stroke-linecap="round"/>
      <rect x="178" y="552" width="150" height="12" rx="5" fill="#1d1a15"/>
      <!-- manequim: cabeça e pescoço -->
      <circle cx="252" cy="96" r="34" fill="#d9c8a8" stroke="#8a764f" stroke-width="3"/>
      <path d="M218 92 a34 34 0 0 1 68 0 l0 8 -68 0Z" fill="#3a3f46"/>
      <rect x="240" y="126" width="24" height="22" fill="#c8b28a"/>
      <circle cx="264" cy="98" r="4" fill="#26221a"/>
      <!-- peitoral da armadura -->
      <path d="M196 150 Q252 132 308 150 L320 268 Q252 292 184 268Z" fill="#4a5058" stroke="#14161a" stroke-width="4"/>
      <path d="M196 196 Q252 182 310 196 M190 238 Q252 224 316 238" stroke="#e86a17" stroke-width="7" fill="none"/>
      <circle cx="252" cy="214" r="17" fill="#14161a" stroke="#c9a227" stroke-width="4"/>
      <circle cx="252" cy="214" r="6" fill="#ff8b3d"/>
      <g fill="#c9a227"><circle cx="208" cy="164" r="5"/><circle cx="298" cy="164" r="5"/><circle cx="200" cy="256" r="5"/><circle cx="306" cy="256" r="5"/></g>
      <!-- mochila de bateria -->
      <rect x="150" y="162" width="42" height="104" rx="9" fill="#2b2e33" stroke="#14161a" stroke-width="4"/>
      <rect x="160" y="176" width="22" height="58" fill="#f7d154"/>
      <path d="M171 184 l-7 20 h9 l-6 18 16-24 h-10 l7-14Z" fill="#26221a"/>
      <!-- braço articulado com pistões (ombro → cotovelo → mão no engradado) -->
      <circle cx="312" cy="168" r="19" fill="#14161a" stroke="#c9a227" stroke-width="5"/>
      <path d="M312 168 L384 238" stroke="#4a5058" stroke-width="30" stroke-linecap="round"/>
      <path d="M298 196 L356 254" stroke="#14161a" stroke-width="13" stroke-linecap="round"/>
      <path id="haste-braco" d="M330 224 L372 264" stroke="#e8edf2" stroke-width="7" stroke-linecap="round"/>
      <circle cx="384" cy="238" r="16" fill="#14161a" stroke="#c9a227" stroke-width="5"/>
      <path d="M384 238 L366 330" stroke="#4a5058" stroke-width="26" stroke-linecap="round"/>
      <path d="M402 252 L388 322" stroke="#14161a" stroke-width="11" stroke-linecap="round"/>
      <path d="M396 284 L390 318" stroke="#e8edf2" stroke-width="6" stroke-linecap="round"/>
      <circle cx="366" cy="336" r="13" fill="#d9c8a8" stroke="#8a764f" stroke-width="3"/>
      <!-- engradado erguido -->
      <g id="engradado">
        <rect x="318" y="348" width="118" height="88" fill="#9a6b38" stroke="#5e3f1c" stroke-width="5"/>
        <path d="M318 377 h118 M318 406 h118 M377 348 v88 M318 348 l118 88 M436 348 l-118 88" stroke="#5e3f1c" stroke-width="4"/>
        <text x="377" y="398" text-anchor="middle" font-family="monospace" font-size="17" fill="#3d2810">18 kg</text>
      </g>
      <!-- cinto e pernas com pistões -->
      <rect x="190" y="278" width="128" height="30" rx="8" fill="#2b2e33" stroke="#14161a" stroke-width="4"/>
      <rect x="238" y="284" width="30" height="18" fill="#c9a227"/>
      <circle cx="252" cy="322" r="16" fill="#14161a" stroke="#c9a227" stroke-width="5"/>
      <path d="M252 322 L238 412" stroke="#4a5058" stroke-width="32" stroke-linecap="round"/>
      <path d="M216 330 L206 404" stroke="#14161a" stroke-width="12" stroke-linecap="round"/>
      <path d="M210 366 L207 400" stroke="#e8edf2" stroke-width="6" stroke-linecap="round"/>
      <circle cx="238" cy="412" r="15" fill="#14161a" stroke="#c9a227" stroke-width="5"/>
      <path d="M238 412 L252 492" stroke="#4a5058" stroke-width="27" stroke-linecap="round"/>
      <path d="M268 420 L278 484" stroke="#14161a" stroke-width="11" stroke-linecap="round"/>
      <path d="M273 452 L277 482" stroke="#e8edf2" stroke-width="6" stroke-linecap="round"/>
      <circle cx="252" cy="492" r="12" fill="#14161a" stroke="#c9a227" stroke-width="4"/>
      <path d="M238 500 h64 l10 16 h-84Z" fill="#2b2e33" stroke="#14161a" stroke-width="3"/>
      <!-- etiquetas de junta -->
      <g font-family="monospace" font-size="13" fill="#f2ead8">
        <text x="338" y="162">ombro</text><text x="404" y="234">cotovelo</text>
        <text x="96" y="300">lombar</text><text x="120" y="416">joelho</text>
        <text x="286" y="496">tornozelo</text>
      </g>
    </svg>
    <p class="legenda">Armadura articulada no manequim do cavalete: placas de aço grafite,
    juntas de latão, pistões cromados e mochila de bateria. É desenho de oficina para a
    <strong>simulação</strong> — nenhum aparelho de verdade mora aqui.</p>
  </section>

  <section class="prancheta" aria-label="Prancheta de dimensionamento simulado">
    <div class="presilha"></div>
    <h2>Ficha de dimensionamento</h2>
    <p class="sub">Simulação de brinquedo: torque por junta, carga, bateria e limites fictícios.</p>
    <form id="ficha">
      <label>Tarefa simulada
        <select id="tarefa">
          <option value="levantar">Levantar carga do chão</option>
          <option value="caminhar">Caminhar com carga</option>
          <option value="agachar">Agachar e levantar</option>
          <option value="subir_escada">Subir escada com carga</option>
        </select>
      </label>
      <label>Massa da pessoa (kg) <output id="o-massa">78</output>
        <input type="range" id="massa" min="30" max="200" step="1" value="78"></label>
      <label>Carga externa (kg) <output id="o-carga">18</output>
        <input type="range" id="carga" min="0" max="80" step="1" value="18"></label>
      <label>Assistência da armadura (%) <output id="o-assist">45</output>
        <input type="range" id="assist" min="0" max="80" step="1" value="45"></label>
      <label>Bateria fictícia (Wh) <output id="o-bateria">1000</output>
        <input type="range" id="bateria" min="50" max="2000" step="10" value="1000"></label>
      <label>Duração pedida (h) <output id="o-duracao">4</output>
        <input type="range" id="duracao" min="0.5" max="12" step="0.5" value="4"></label>
      <button type="submit">Dimensionar na simulação</button>
    </form>
    <div id="saida" aria-live="polite"></div>
  </section>
</main>
<footer>ARA 961 roda só em 127.0.0.1:9610, sem rede externa e sem telemetria.
API: GET /api/health · GET /api/demo · POST /api/dimensionar.
Repete-se porque importa: simulação de brinquedo, não é equipamento real nem recomendação de uso.</footer>
<script>
const $ = (id) => document.getElementById(id);
for (const [campo, saida] of [["massa","o-massa"],["carga","o-carga"],["assist","o-assist"],["bateria","o-bateria"],["duracao","o-duracao"]]) {
  $(campo).addEventListener("input", (e) => { $(saida).textContent = e.target.value; });
}
function fmt(n, casas) { return n.toFixed(casas).replace(".", ","); }
function desenhar(r) {
  const classe = r.veredito === "fora_dos_limites" ? "fora" : r.veredito === "atencao" ? "atencao" : "";
  const linhas = r.juntas.map((j) =>
    "<tr><td>" + j.rotulo + "</td><td>" + fmt(j.torqueBrutoNm,2) + "</td><td>" +
    fmt(j.torqueAssistidoNm,2) + "</td><td>" + fmt(j.torqueRestanteNm,2) + "</td><td>" +
    j.limiteAssistenciaNm + "</td><td><div class='barra'><i class='" +
    (j.dentroDoLimite ? "" : "estourou") + "' style='width:" + Math.min(100, j.usoDoLimitePct) +
    "%'></i></div></td><td>" + fmt(j.usoDoLimitePct,1) + "%</td></tr>").join("");
  const recados = r.violacoes.map((v) => "<li><strong>Violação:</strong> " + v + "</li>").join("") +
    r.alertas.map((a) => "<li><strong>Alerta:</strong> " + a + "</li>").join("");
  $("saida").innerHTML =
    "<div class='carimbo " + classe + "'>" + r.vereditoRotulo + "</div>" +
    "<div class='medidores'>" +
    "<div>Autonomia simulada: <strong>" + fmt(r.autonomiaEstimadaH,2) + " h</strong>" +
    "<div class='tubo'><i style='width:" + Math.min(100, r.autonomiaEstimadaH / r.cenario.duracaoH * 100) + "%'></i></div>" +
    "potência média " + fmt(r.potenciaMediaW,1) + " W · mínimo sugerido " + r.bateriaMinimaSugeridaWh + " Wh</div>" +
    "<div>Mobilidade estimada: <strong>" + fmt(r.mobilidadeEstimadaPct,1) + "%</strong>" +
    "<div class='tubo'><i style='width:" + r.mobilidadeEstimadaPct + "%'></i></div>" +
    "torque assistido total " + fmt(r.torqueAssistidoTotalNm,2) + " N·m</div></div>" +
    "<table><thead><tr><th>Junta</th><th>Bruto</th><th>Assistido</th><th>Restante</th><th>Limite</th><th>Uso do limite</th><th>%</th></tr></thead>" +
    "<tbody>" + linhas + "</tbody></table>" +
    (recados ? "<ul class='recados'>" + recados + "</ul>" : "") +
    "<p><em>" + r.aviso + "</em></p>";
}
async function dimensionar() {
  const corpo = {
    massaUsuarioKg: Number($("massa").value), cargaKg: Number($("carga").value),
    tarefa: $("tarefa").value, assistenciaPct: Number($("assist").value),
    bateriaWh: Number($("bateria").value), duracaoH: Number($("duracao").value),
  };
  try {
    const r = await fetch("/api/dimensionar", { method: "POST",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
    const dados = await r.json();
    if (!r.ok) throw new Error(dados.erro || "erro na simulação");
    desenhar(dados);
  } catch (e) {
    $("saida").innerHTML = "<p class='erro'>" + e.message + "</p>";
  }
}
$("ficha").addEventListener("submit", (e) => { e.preventDefault(); dimensionar(); });
fetch("/api/demo").then((r) => r.json()).then(desenhar)
  .catch(() => { $("saida").innerHTML = "<p class='erro'>Não consegui carregar a demo.</p>"; });
</script>
</body>
</html>
`;
