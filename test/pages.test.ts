import { describe, it, expect } from "vitest";
import { paginaDecisao } from "../src/pages.js";
import { decisaoValida, explicacaoValida } from "./fixtures.js";

describe("Página da decisão", () => {
  it("mostra a pergunta, o contexto, as opções com prós e contras e a pergunta de reflexão", () => {
    const decisao = decisaoValida();

    const html = paginaDecisao(decisao);

    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain(decisao.pergunta);
    expect(html).toContain(decisao.contexto);
    expect(html).toContain(decisao.perguntaReflexao);
    for (const opcao of decisao.opcoes) {
      expect(html).toContain(opcao.titulo);
    }
    for (const tradeoff of decisao.tradeoffs) {
      for (const texto of [...tradeoff.vantagens, ...tradeoff.desvantagens]) {
        expect(html).toContain(texto);
      }
    }
  });

  it("destaca a opção recomendada pelo agente", () => {
    const decisao = { ...decisaoValida(), recomendacao: "b" };

    const html = paginaDecisao(decisao);

    expect(html).toContain("Recomendação do agente: SQLite");
    expect(html).not.toContain("Recomendação do agente: Arquivo JSON");
  });

  it("mostra como texto o que vem do agente, sem virar HTML", () => {
    const decisao = decisaoValida();
    decisao.contexto = 'Use <script>alert("x")</script> & veja';
    decisao.opcoes[0]!.titulo = "<b>JSON</b>";

    const html = paginaDecisao(decisao);

    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<b>JSON</b>");
    expect(html).toContain("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; veja");
    expect(html).toContain("&lt;b&gt;JSON&lt;/b&gt;");
  });

  it("tem um formulário com a escolha, a justificativa obrigatória e o botão não sei", () => {
    const decisao = decisaoValida();

    const html = paginaDecisao(decisao, { acao: "/responder?id=123&token=abc" });

    expect(html).toContain('<form method="post" action="/responder?id=123&amp;token=abc">');
    for (const opcao of decisao.opcoes) {
      expect(html).toMatch(
        new RegExp(`<input type="radio" name="opcaoId" value="${opcao.id}" required>`),
      );
    }
    expect(html).not.toContain("checked");
    expect(html).toMatch(/<textarea name="motivo" required>/);
    expect(html).toMatch(/<button type="submit" name="acao" value="decidir">/);
    expect(html).toMatch(
      /<button type="submit" name="acao" value="nao_sei" formnovalidate>Não sei<\/button>/,
    );
  });

  it("mostra a explicação, com o diagrama como texto, junto das opções", () => {
    const explicacao = explicacaoValida();
    explicacao.diagrama = "flowchart LR\n  A --> B[<script>]";

    const html = paginaDecisao(decisaoValida(), { explicacao });

    expect(html).toContain("Conceitos");
    expect(html).toContain(explicacao.conceitos[0]!.termo);
    expect(html).toContain(explicacao.conceitos[0]!.definicao);
    expect(html).toContain(explicacao.diferencas);
    expect(html).toContain(explicacao.relacaoComProjeto);
    expect(html).toContain('<pre class="mermaid">flowchart LR\n  A --&gt; B[&lt;script&gt;]</pre>');
    expect(html.indexOf("Conceitos")).toBeLessThan(html.indexOf("Arquivo JSON"));
  });
});
