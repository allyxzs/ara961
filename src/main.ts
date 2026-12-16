import { readFileSync, writeFileSync } from "node:fs";
import { dimensionar, type Cenario } from "./exoesqueleto.ts";
import { imprimirResultado, resultadoDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";

const VERSAO = "1.0.0";
const AJUDA = `ARA 961 — Exoesqueletos (armadura articulada no manequim da oficina)
Dimensionamento SIMULADO de exoesqueleto: torque por junta, carga,
bateria e limites de segurança fictícios, com veredito.

⚠ SIMULAÇÃO DE BRINQUEDO: não é equipamento real, não é projeto de
engenharia e não é recomendação de uso, compra ou construção.

Uso:
  ./bin/ara961 demo                        cenário fictício da demo
  ./bin/ara961 dimensionar exemplo/cenario.json
                                           dimensiona o cenário do arquivo JSON
  ./bin/ara961 grafico [arquivo]           barras SVG da demo (padrão: stdout)
  ./bin/ara961 serve [--porta N]           oficina web em 127.0.0.1:9610
  ./bin/ara961 --version                   versão
  ./bin/ara961 --help                      esta ajuda

Formato do cenário (veja exemplo/cenario.json):
  {"massaUsuarioKg":78,"cargaKg":18,"tarefa":"levantar",
   "assistenciaPct":45,"bateriaWh":1000,"duracaoH":4}
  tarefas: levantar, caminhar, agachar, subir_escada
`;

function main(args: string[]): number {
  const [comando, ...resto] = args;
  try {
    switch (comando) {
      case undefined:
      case "--help":
      case "-h":
      case "help":
      case "ajuda":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "version":
        console.log(`ara961 ${VERSAO}`);
        return 0;
      case "demo":
        imprimirResultado(resultadoDemo());
        return 0;
      case "dimensionar": {
        if (!resto[0]) throw new Error("uso: dimensionar <arquivo.json> (veja exemplo/cenario.json)");
        const cenario = JSON.parse(readFileSync(resto[0], "utf-8")) as Cenario;
        imprimirResultado(dimensionar(cenario));
        return 0;
      }
      case "grafico": {
        const svg = graficoSvg();
        if (resto[0]) writeFileSync(resto[0], svg);
        else process.stdout.write(svg);
        return 0;
      }
      case "serve": {
        let porta = PORTA_PADRAO;
        for (let i = 0; i < resto.length; i++) {
          if (resto[i] === "--porta" && resto[i + 1]) {
            porta = Number(resto[i + 1]);
            if (!Number.isInteger(porta) || porta <= 0) throw new Error(`porta inválida: ${resto[i + 1]}`);
            i++;
          } else {
            throw new Error(`argumento desconhecido: ${resto[i]}`);
          }
        }
        servir(porta);
        return 0;
      }
      default:
        throw new Error(`comando desconhecido: ${comando} (tente --help)`);
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

process.exitCode = main(process.argv.slice(2));
