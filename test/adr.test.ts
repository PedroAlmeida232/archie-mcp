import { describe, it, expect } from "vitest";
import { gerarAdr, nomeDoArquivo } from "../src/adr.js";
import { decisaoValida } from "./fixtures.js";

describe("ADR", () => {
  it("gera o markdown no formato do README a partir da decisão e da resposta", () => {
    const markdown = gerarAdr({
      numero: 1,
      data: "2026-12-04",
      decisao: decisaoValida(),
      resposta: { opcaoId: "b", motivo: "Vou precisar filtrar por data." },
    });

    expect(markdown).toBe(`# 0001. Onde guardar as decisões?

Data: 2026-12-04
Status: Aceita

## Contexto

O servidor precisa guardar as decisões tomadas em cada projeto.

## Opções consideradas

- Arquivo JSON: Fácil de ler e versionar; Consultas com filtro são manuais.
- SQLite: Consultas com SQL; Arquivo binário, ruim de revisar no git.

## Decisão

SQLite. Recomendação do agente: Arquivo JSON.

## Justificativa

Pergunta de reflexão: O que acontece se o volume de decisões crescer 10x?

Vou precisar filtrar por data.

## Consequências

- Arquivo binário, ruim de revisar no git
`);
  });

  it("monta o nome do arquivo com o número e o título sem acentos nem pontuação", () => {
    expect(nomeDoArquivo(1, "Onde guardar as decisões?")).toBe(
      "0001-onde-guardar-as-decisoes.md",
    );
    expect(nomeDoArquivo(12, "  Usar PostgreSQL / MongoDB: qual?  ")).toBe(
      "0012-usar-postgresql-mongodb-qual.md",
    );
  });
});
