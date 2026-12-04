import type { Decisao } from "./core/decisao.js";
import type { Explicacao } from "./core/explicacao.js";

export function paginaDecisao(
  decisao: Decisao,
  {
    acao = "",
    erro,
    explicacao,
  }: { acao?: string; erro?: string; explicacao?: Explicacao } = {},
): string {
  const recomendada = decisao.opcoes.find((o) => o.id === decisao.recomendacao);
  const opcoes = decisao.opcoes
    .map((opcao) => {
      const tradeoffs = decisao.tradeoffs.filter((t) => t.opcaoId === opcao.id);
      const pros = tradeoffs.flatMap((t) => t.vantagens);
      const contras = tradeoffs.flatMap((t) => t.desvantagens);
      return `<section class="opcao">
  <h2><label><input type="radio" name="opcaoId" value="${e(opcao.id)}" required> ${e(opcao.titulo)}</label></h2>
  ${opcao.descricao ? `<p>${e(opcao.descricao)}</p>` : ""}
  <h3>Prós</h3>
  <ul>${pros.map((p) => `<li>${e(p)}</li>`).join("")}</ul>
  <h3>Contras</h3>
  <ul>${contras.map((c) => `<li>${e(c)}</li>`).join("")}</ul>
</section>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>${e(decisao.pergunta)}</title>
</head>
<body>
<h1>${e(decisao.pergunta)}</h1>
${erro ? `<p class="erro" role="alert"><strong>${e(erro)}</strong></p>` : ""}
<p>${e(decisao.contexto)}</p>
${explicacao ? secaoExplicacao(explicacao) : ""}
${recomendada ? `<p class="recomendacao">Recomendação do agente: ${e(recomendada.titulo)}</p>` : ""}
<form method="post" action="${e(acao)}">
${opcoes}
<h2>Por que esta opção?</h2>
<label><strong>${e(decisao.perguntaReflexao)}</strong><br>
Explique por que você escolheu esta opção.<br>
<textarea name="motivo" required></textarea></label>
<p>
<button type="submit" name="acao" value="decidir">Decidir</button>
<button type="submit" name="acao" value="nao_sei" formnovalidate>Não sei</button>
</p>
</form>
</body>
</html>
`;
}

function secaoExplicacao(explicacao: Explicacao): string {
  const conceitos = explicacao.conceitos
    .map((c) => `<dt>${e(c.termo)}</dt><dd>${e(c.definicao)}</dd>`)
    .join("");
  return `<section class="explicacao">
<h2>Conceitos</h2>
<dl>${conceitos}</dl>
<h2>Diferenças entre as opções</h2>
<p>${e(explicacao.diferencas)}</p>
<h2>Relação com o seu projeto</h2>
<p>${e(explicacao.relacaoComProjeto)}</p>
<h2>Diagrama</h2>
<pre class="mermaid">${e(explicacao.diagrama)}</pre>
</section>`;
}

function e(texto: string): string {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
