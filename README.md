<p align="center">
  <img src="assets/demo.gif" width="820" alt="Oficina do exoesqueleto: a armadura articulada no manequim ergue e abaixa um engradado de 18 kg, pistões cromados estendendo e recolhendo, ao lado da prancheta de dimensionamento">
</p>

<p align="center">
  <img src="assets/logo.svg" width="96" alt="Armadura articulada grafite com juntas de latão e pistão cromado no braço">
</p>

<h1 align="center">ARA 961 — Exoesqueletos</h1>

<p align="center"><em>Força e mobilidade ampliadas — na prancheta da oficina, com pistões e limites.</em></p>

<p align="center">
  <img src="assets/print.png" width="820" alt="Manequim de oficina vestindo a armadura articulada com pistões, segurando engradado de 18 kg, ao lado da prancheta com torque por junta e o carimbo dentro dos limites fictícios">
</p>

O **Exoesqueletos** faz o **dimensionamento simulado** de uma armadura
articulada fictícia: a partir da massa da pessoa, da carga, da tarefa
(levantar, caminhar, agachar ou subir escada) e da assistência desejada,
ele calcula o **torque por junta** (ombro, cotovelo, lombar, quadril,
joelho e tornozelo), quanto a armadura assumiria, quanto sobraria para a
pessoa, a **força nos pistões**, a **potência média**, a **autonomia da
bateria**, a **mobilidade estimada** e um **veredito** contra limites de
segurança fictícios. Tudo **100% na sua máquina**, em TypeScript só com a
biblioteca padrão do Node 22+.

> **⚠ SIMULAÇÃO DE BRINQUEDO — leia antes de brincar:** isto é um modelo
> fictício e simplificado, só para explorar ordens de grandeza.
> **Não é equipamento real, não é projeto de engenharia e não é
> recomendação de uso, compra ou construção.** Nenhum número daqui deve
> ser usado para projetar, vestir ou operar aparelho algum, nem substitui
> profissionais de engenharia, ergonomia ou saúde. Os limites de
> segurança são inventados para a simulação e não protegem ninguém de
> verdade.

É o agente **961** da família ARA (9xx — Inteligência & Pesquisa).

## A demonstração

`./bin/ara961 demo` dimensiona, num cenário fictício fixo, uma pessoa de
78 kg levantando 18 kg com 45% de assistência, bateria de 1000 Wh por
4 h — sempre com os mesmos valores:

| Junta | Bruto (N·m) | Assistido (N·m) | Restante (N·m) | Limite fictício | Uso | Pistão (N) |
|---|---|---|---|---|---|---|
| Ombro | 53,68 | 24,16 | 29,52 | 55 | 43,9% | 483 |
| Cotovelo | 38,94 | 17,52 | 21,41 | 40 | 43,8% | 350 |
| Lombar | 143,25 | 64,46 | 78,79 | 110 | 58,6% | 1289 |
| Quadril | 130,45 | 58,70 | 71,75 | 100 | 58,7% | 1174 |
| Joelho | 138,91 | 62,51 | 76,40 | 95 | 65,8% | 1250 |
| Tornozelo | 101,17 | 45,52 | 55,64 | 65 | 70,0% | 910 |

- **Torque assistido total: 272,87 N·m** de 606,40 N·m brutos.
- **Potência média simulada: 178,7 W** → energia de 714,8 Wh em 4 h,
  **autonomia estimada de 4,76 h** e bateria mínima sugerida de 850 Wh.
- **Mobilidade estimada: 73,6%** e veredito **dentro dos limites
  fictícios da simulação**. (Suba a carga para 55 kg ou a assistência
  para 75% e o carimbo vira *fora dos limites* — é assim que a simulação
  diz “não dimensione assim”.)

<p align="center">
  <img src="assets/grafico.svg" width="820" alt="Barras por junta: torque bruto em cinza, assistido em laranja e o limite fictício marcado em latão">
</p>

## Como a simulação calcula

1. **Torque bruto por junta** (modelo estático simplificado):
   `τ = (fração corporal·massa + fração da carga·carga) · 9,81 · alavanca · fator dinâmico da tarefa`.
2. **Assistência**: a fração pedida do torque bruto, **limitada ao teto
   fictício de cada junta**; o restante fica com a pessoa. A força do
   pistão é o torque assistido dividido por um braço fictício de 5 cm.
3. **Bateria**: potência média = torque assistido total × velocidade
   angular fictícia da tarefa ÷ eficiência de 75% + 15 W de eletrônica;
   autonomia = 85% da bateria ÷ potência.
4. **Veredito**: violações (junta acima do limite, carga acima de 40 kg,
   assistência acima de 70%) → *fora dos limites*; alertas (perto do
   limite, bateria curta, mobilidade baixa) → *atenção*; senão, *dentro
   dos limites fictícios*.

## Como rodar

Pré-requisito: Node 22.18+ (type stripping nativo; zero dependências,
sem build).

```sh
./bin/ara961 demo                              # cenário fictício da demo
./bin/ara961 dimensionar exemplo/cenario.json  # dimensiona o seu cenário (JSON)
./bin/ara961 grafico assets/grafico.svg        # barras SVG da demo
./bin/ara961 serve                             # oficina web em http://127.0.0.1:9610
./bin/ara961 --help                            # ajuda completa
```

Formato do cenário (veja `exemplo/cenario.json`):

```json
{"massaUsuarioKg": 78, "cargaKg": 18, "tarefa": "levantar",
 "assistenciaPct": 45, "bateriaWh": 1000, "duracaoH": 4}
```

Tarefas: `levantar`, `caminhar`, `agachar`, `subir_escada`. Também dá
para usar o `Makefile`: `make demo`, `make serve`, `make test`,
`make check`.

## A oficina web

`./bin/ara961 serve` abre a oficina em **http://127.0.0.1:9610** — só
nesta máquina, nunca na rede. A interface é a **armadura articulada no
manequim de oficina**: placas de aço grafite, **juntas de latão**,
**pistões cromados**, mochila de bateria, parede de pegboard com
ferramentas, faixa zebrada no chão e a **prancheta de especificações**
com controles deslizantes, medidores de autonomia e mobilidade, tabela
de torque por junta e o **carimbo do veredito**. A faixa amarela de
aviso — *simulação de brinquedo, não é equipamento real nem
recomendação de uso* — fica sempre visível. Tudo desenhado à mão em
CSS/SVG, fontes do sistema, zero CDN — funciona offline.

### API JSON

| Rota | Método | O que faz |
|---|---|---|
| `/` | GET | a oficina (HTML) |
| `/api/health` | GET | `{"ok":true,"agente":"ara961","porta":9610}` |
| `/api/demo` | GET | o dimensionamento da demo |
| `/api/dimensionar` | POST | cenário JSON → torques, bateria, mobilidade e veredito |

Toda resposta de dimensionamento carrega o campo `aviso` com a ressalva
de simulação de brinquedo. Respostas: `200` sucesso, `400` cenário
inválido, `404` rota desconhecida, `405` método errado. Corpo limitado
a 256 KB, `Cache-Control: no-store`.

```sh
curl -s -X POST http://127.0.0.1:9610/api/dimensionar \
  -H 'Content-Type: application/json' \
  -d '{"massaUsuarioKg":78,"cargaKg":18,"tarefa":"levantar","assistenciaPct":45,"bateriaWh":1000,"duracaoH":4}'
```

## Privacidade

Local e privado por desenho: servidor só em `127.0.0.1:9610`, sem rede
externa, sem CDN, sem telemetria e sem dependências. O cenário que você
digitar nunca sai da sua máquina.

## Testes

```sh
make check   # testes + gráfico com diff + demo + exemplo
```

São 13 testes (núcleo, demo determinística, limites/veredito, bateria,
servidor e gráfico) com `node --test`, sem nenhuma dependência. O CI
(`ubuntu-24.04`) roda testes, demo, exemplo e o gráfico com diff.

## Licença

MIT © 2026 allyxzs. E, porque importa: **simulação de brinquedo — não é
equipamento real nem recomendação de uso.**
