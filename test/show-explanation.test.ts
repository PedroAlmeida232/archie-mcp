import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { decisaoValida, explicacaoValida } from "./fixtures.js";
import { conectar, enviar, pastaTemporaria, textoDe } from "./mcp.js";

describe("show_explanation de ponta a ponta", () => {
  it("mostra a explicação junto das opções, espera a decisão e grava o ADR", async () => {
    const pasta = await pastaTemporaria();
    const explicacao = explicacaoValida();
    let pessoa: Promise<string> | undefined;
    const cliente = await conectar({
      pastaDecisoes: pasta,
      hoje: () => "2026-12-04",
      abrirNavegador: (url) => {
        pessoa = (async () => {
          const pagina = await (await fetch(url)).text();
          await enviar(url, {
            opcaoId: "a",
            motivo: "Depois da explicação, prefiro revisar no git.",
            acao: "decidir",
          });
          return pagina;
        })();
      },
    });

    const resultado = await cliente.callTool({
      name: "show_explanation",
      arguments: { decisao: decisaoValida(), explicacao },
    });
    const pagina = await pessoa!;
    const adr = join(pasta, "0001-onde-guardar-as-decisoes.md");

    expect(pagina).toContain(explicacao.relacaoComProjeto);
    expect(pagina).toContain("Arquivo JSON");
    expect(JSON.parse(textoDe(resultado))).toEqual({
      status: "decided",
      opcaoId: "a",
      motivo: "Depois da explicação, prefiro revisar no git.",
      adr,
    });
    expect(await readFile(adr, "utf8")).toContain("prefiro revisar no git");

    await cliente.close();
  });

  it("recusa explicação incompleta com erro claro, sem abrir a página", async () => {
    let abriu = false;
    const cliente = await conectar({
      pastaDecisoes: await pastaTemporaria(),
      hoje: () => "2026-12-04",
      abrirNavegador: () => {
        abriu = true;
      },
    });

    const resultado = await cliente.callTool({
      name: "show_explanation",
      arguments: {
        decisao: decisaoValida(),
        explicacao: { ...explicacaoValida(), conceitos: [] },
      },
    });

    expect(resultado.isError).toBe(true);
    expect(textoDe(resultado)).toContain("a explicação precisa de pelo menos um conceito");
    expect(abriu).toBe(false);

    await cliente.close();
  });
});
