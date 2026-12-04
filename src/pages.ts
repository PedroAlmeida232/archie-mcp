import type { Decisao } from "./core/decisao.js";

export function paginaDecisao(decisao: Decisao): string {
  const recomendada = decisao.opcoes.find((o) => o.id === decisao.recomendacao);
  const opcoes = decisao.opcoes
    .map((opcao) => {
      const tradeoffs = decisao.tradeoffs.filter((t) => t.opcaoId === opcao.id);
      const pros = tradeoffs.flatMap((t) => t.vantagens);
      const contras = tradeoffs.flatMap((t) => t.desvantagens);
      return `<section class="opcao">
  <h2>${e(opcao.titulo)}</h2>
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
<p>${e(decisao.contexto)}</p>
${recomendada ? `<p class="recomendacao">Recomendação do agente: ${e(recomendada.titulo)}</p>` : ""}
${opcoes}
<p><strong>${e(decisao.perguntaReflexao)}</strong></p>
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
