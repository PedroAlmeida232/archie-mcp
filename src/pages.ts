import type { Decisao } from "./core/decisao.js";

export function paginaDecisao(
  decisao: Decisao,
  { acao = "", erro }: { acao?: string; erro?: string } = {},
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

function e(texto: string): string {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
