# Ciclo 034: teste

**Comportamento (bloqueio da revisão 032):** todo texto que vem do agente aparece como texto na página; `<`, `>`, `&` e aspas são escapados e nunca viram tags. A página carrega o token na URL, então um `<script>` vindo do agente poderia ler o token e responder no lugar da pessoa.
**Arquivo do teste:** `test/pages.test.ts`
**Nome do teste:** `Página da decisão > mostra como texto o que vem do agente, sem virar HTML`
**Por que falha hoje:** `AssertionError: expected '<!DOCTYPE html>…' not to contain '<script>'`.
**Fora do escopo deste ciclo:** cabeçalho `Content-Security-Policy` no servidor (sugerido para o T09).
**Dúvidas para a pessoa:** nenhuma.
