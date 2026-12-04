import { mkdir, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Decisao } from "./core/decisao.js";
import type { Resposta } from "./core/resposta.js";

type DadosAdr = {
  numero: number;
  data: string;
  decisao: Decisao;
  resposta: Resposta;
};

export function gerarAdr({ numero, data, decisao, resposta }: DadosAdr): string {
  const titulo = (id: string) => decisao.opcoes.find((o) => o.id === id)?.titulo ?? id;
  const prosEContras = (id: string) => {
    const tradeoffs = decisao.tradeoffs.filter((t) => t.opcaoId === id);
    return [
      ...tradeoffs.flatMap((t) => t.vantagens),
      ...tradeoffs.flatMap((t) => t.desvantagens),
    ];
  };
  const contrasEscolhida = decisao.tradeoffs
    .filter((t) => t.opcaoId === resposta.opcaoId)
    .flatMap((t) => t.desvantagens);

  const opcoes = decisao.opcoes
    .map((o) => `- ${o.titulo}: ${prosEContras(o.id).join("; ")}.`)
    .join("\n");

  return `# ${String(numero).padStart(4, "0")}. ${decisao.pergunta}

Data: ${data}
Status: Aceita

## Contexto

${decisao.contexto}

## Opções consideradas

${opcoes}

## Decisão

${titulo(resposta.opcaoId)}. Recomendação do agente: ${titulo(decisao.recomendacao)}.

## Justificativa

Pergunta de reflexão: ${decisao.perguntaReflexao}

${resposta.motivo}

## Consequências

${contrasEscolhida.map((c) => `- ${c}`).join("\n")}
`;
}

export function nomeDoArquivo(numero: number, titulo: string): string {
  const slug = titulo
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${String(numero).padStart(4, "0")}-${slug}.md`;
}

export async function gravarAdr(
  pasta: string,
  dados: Omit<DadosAdr, "numero">,
): Promise<string> {
  await mkdir(pasta, { recursive: true });
  const numeros = (await readdir(pasta))
    .map((nome) => /^(\d{4})-.*\.md$/.exec(nome)?.[1])
    .filter((n): n is string => n !== undefined)
    .map(Number);
  const numero = Math.max(0, ...numeros) + 1;

  const caminho = join(pasta, nomeDoArquivo(numero, dados.decisao.pergunta));
  await writeFile(caminho, gerarAdr({ ...dados, numero }), { flag: "wx" });
  return caminho;
}
