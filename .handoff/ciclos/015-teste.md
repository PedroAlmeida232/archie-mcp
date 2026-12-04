# Ciclo 015: teste

**Comportamento (backlog T05):** uma resposta válida (opção existente e motivo preenchido) é aceita e devolvida sem alteração. Atende ao segundo "deveria corrigir" da revisão 013.
**Arquivo do teste:** `test/core/resposta.test.ts`
**Nome do teste:** `Resposta > aceita uma resposta válida e mantém a opção escolhida e o motivo`
**Por que falha hoje:** **não falha.** O schema dos ciclos 013 e 014 já aceita esse caso. O teste entra como proteção contra um schema que rejeite tudo, como no ciclo 008.
**Fora do escopo deste ciclo:** tipo `Resposta` exportado.
**Dúvidas para a pessoa:** nenhuma.
