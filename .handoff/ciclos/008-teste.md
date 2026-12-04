# Ciclo 008: teste

**Comportamento (backlog T03):** uma decisão válida (pergunta, duas opções e trade-offs) é aceita e devolvida sem alteração. Atende ao primeiro "deveria corrigir" da revisão 007.
**Arquivo do teste:** `test/core/decisao.test.ts`
**Nome do teste:** `Decisao > aceita uma decisão válida e mantém pergunta, opções e trade-offs`
**Por que falha hoje:** **não falha.** O schema do ciclo 007 já aceita esse caso. O teste entra como proteção contra um schema que rejeite tudo (risco apontado na revisão 007), não como vermelho de TDD.
**Fora do escopo deste ciclo:** regra do contra por opção (ciclo 009), ids repetidos (T04).
**Dúvidas para a pessoa:** nenhuma.
