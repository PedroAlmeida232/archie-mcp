# Ciclo 030: revisão

**Veredito:** aprovado

| Gravidade | Onde | Problema | Sugestão |
|---|---|---|---|
| sugestão | `src/web.ts:38` | Comparar o tamanho antes do `timingSafeEqual` revela o tamanho do token; é fixo (64 caracteres) e não é segredo. | Nada a fazer. |
| sugestão | `src/web.ts` | Quando a página tiver formulário (T09), o token precisa ir também no envio da resposta, senão o POST cai no 403. | Lembrar no T09. |

Verificado: o token é checado em toda requisição, antes de qualquer rota, `npm test` (31) e `npm run typecheck` passam.

**Casos de borda sem teste:** token repetido na query (`?token=a&token=b`; vale o primeiro).
