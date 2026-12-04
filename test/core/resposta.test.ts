import { describe, it, expect } from "vitest";
import { criarRespostaSchema } from "../../src/core/resposta.js";

const decisao = {
  pergunta: "Onde guardar as decisões?",
  opcoes: [
    { id: "a", titulo: "Arquivo JSON" },
    { id: "b", titulo: "SQLite" },
  ],
  tradeoffs: [
    {
      opcaoId: "a",
      vantagens: ["Fácil de ler e versionar"],
      desvantagens: ["Consultas com filtro são manuais"],
    },
    {
      opcaoId: "b",
      vantagens: ["Consultas com SQL"],
      desvantagens: ["Arquivo binário, ruim de revisar no git"],
    },
  ],
};

describe("Resposta", () => {
  it("rejeita uma resposta que escolhe uma opção inexistente na decisão", () => {
    const RespostaSchema = criarRespostaSchema(decisao);

    const resultado = RespostaSchema.safeParse({
      opcaoId: "c",
      motivo: "O projeto já usa Postgres em outro serviço",
    });

    expect(resultado.success).toBe(false);
  });

  it("rejeita uma resposta sem motivo, com motivo vazio ou só com espaços", () => {
    const RespostaSchema = criarRespostaSchema(decisao);

    const semMotivo = RespostaSchema.safeParse({ opcaoId: "a" });
    const vazio = RespostaSchema.safeParse({ opcaoId: "a", motivo: "" });
    const emBranco = RespostaSchema.safeParse({ opcaoId: "a", motivo: "   " });

    expect(semMotivo.success).toBe(false);
    expect(vazio.success).toBe(false);
    expect(emBranco.success).toBe(false);
  });

  it("aceita uma resposta válida e mantém a opção escolhida e o motivo", () => {
    const RespostaSchema = criarRespostaSchema(decisao);
    const resposta = {
      opcaoId: "a",
      motivo: "Quero revisar as decisões no git junto com o código",
    };

    const resultado = RespostaSchema.safeParse(resposta);

    expect(resultado.success).toBe(true);
    expect(resultado.data).toEqual(resposta);
  });

  it("reconhece a opção escolhida mesmo com espaços nas pontas do opcaoId", () => {
    const RespostaSchema = criarRespostaSchema(decisao);

    const resultado = RespostaSchema.safeParse({
      opcaoId: " b ",
      motivo: "Vou precisar filtrar por data",
    });

    expect(resultado.success).toBe(true);
    expect(resultado.data?.opcaoId).toBe("b");
  });
});
