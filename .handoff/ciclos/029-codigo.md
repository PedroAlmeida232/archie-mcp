# Ciclo 029: código

**Arquivos alterados:** `src/web.ts` (novo)
**O que foi implementado:** `iniciarWeb()` cria um `node:http` que ouve em `127.0.0.1` na porta `0` (o sistema escolhe uma livre) e responde 200 a tudo. O token são 32 bytes de `randomBytes` em hex. `fechar()` encerra o servidor.
**Resultado:** `npm test` passou (30 testes) e `npm run typecheck` passou. O teste não foi alterado.
**Além do mínimo, de propósito:** o token já é aleatório. Um token fixo passaria no teste, mas deixaria uma janela insegura no código. O ciclo 031 fixa esse comportamento com teste próprio.
**O que ficou de fora de propósito:** checar o token (030).
**Dúvidas para a pessoa:** nenhuma.
