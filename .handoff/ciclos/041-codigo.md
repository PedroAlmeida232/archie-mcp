# Ciclo 041: código

**Arquivos alterados:** `src/tools/ask-decision.ts`
**O que foi implementado:** no POST, `acao=nao_sei` responde 200 com um aviso e resolve a pendente com `{ tipo: "nao_sei" }`, sem validar opção nem motivo. A ferramenta, ao receber esse resultado, fecha o servidor e devolve `needs_explanation` sem gravar ADR.
**Resultado:** `npm test` passou (42 testes) e `npm run typecheck` passou. O teste não foi alterado.
**O que ficou de fora de propósito:** guardar a decisão para o `show_explanation` retomar (T10 decide como).
**Dúvidas para a pessoa:** nenhuma.
