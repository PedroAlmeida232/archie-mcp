# Backlog de desenvolvimento

Detalha os marcos M1 a M7 do plano do bot do Instagram (PR #2, `docs/PLANO-BOT-INSTAGRAM.md`).

**Como ler:** cada tarefa (`Tnn`) vira **um ciclo** do fluxo `.handoff/` (um teste, depois o código mínimo, depois a revisão). O campo "Teste" é o comportamento que o teste deve descrever. Estimativa: P (até 1h), M (até meio dia), G (até 1 dia).

**Status:** M1 concluído e M2 reescrito para seguir o README (ver a nota no M2). M3 a M7 são **provisórios** até as decisões em aberto do plano serem respondidas (usuários do bot, JSON ou SQLite, hospedagem, comandos livres).

## M1: Núcleo de decisões (`src/core`)

| ID | Tarefa | Teste | Depende | Est. |
|---|---|---|---|---|
| T01 | Schema zod de `Opcao` (id, título, descrição) | rejeita opção sem título; aceita opção válida | - | P |
| T02 | Schema de `TradeOff` (vantagem/desvantagem por opção) | exige ao menos uma vantagem ou desvantagem | T01 | P |
| T03 | Schema de `Decisao` (pergunta, 2 ou mais opções, trade-offs) | rejeita decisão com menos de 2 opções | T01, T02 | P |
| T04 | Ids únicos de opção dentro da decisão | rejeita ids repetidos | T03 | P |
| T05 | Tipo `Resposta` (opção escolhida + motivo) | rejeita resposta com opção inexistente na decisão | T03 | M |
| T06 | Serialização para JSON e leitura de volta | decisão salva e relida é igual à original | T03 | P |

## M2: Ferramentas MCP do README (`src/index.ts`, `src/server.ts`, `src/tools`)

Reescrito em 2026-12-04 para seguir o README (escolha do Pedro): as ferramentas são `ask_decision` e `show_explanation`, com página HTML local e ADR em `docs/decisions/`. Os ids T08 a T11 foram reaproveitados; as tarefas novas usam ids a partir de T36 para não colidir com M3 a M7. A coluna "Ordem" diz a sequência.

| Ordem | ID | Tarefa | Teste | Depende | Est. |
|---|---|---|---|---|---|
| 1 | T07 | Subir o servidor MCP via stdio (**concluído**) | cliente de teste conecta e lista as ferramentas | M1 | M |
| 2 | T08 | Registrar `ask_decision` com validação da entrada | aparece na listagem; menos de 2 opções ou opção sem contra devolve erro claro | T07, M1 | M |
| 3 | T36 | Entrada completa do `ask_decision` | aceita contexto, prós e contras por opção, recomendação e a pergunta de reflexão | T08 | M |
| 4 | T37 | Decisões pendentes em memória (`src/store.ts`) | cria pendente, resolve com resposta e quem espera recebe a resposta | M1 | P |
| 5 | T38 | Servidor HTTP local (`src/web.ts`) | ouve só em `127.0.0.1`, porta aleatória; sem token correto devolve 403 | - | M |
| 6 | T39 | Página da decisão (`src/pages.ts`) | HTML mostra contexto, opções com prós e contras, recomendação e pergunta | T36 | M |
| 7 | T40 | Gravação do ADR (`src/adr.ts`) | grava `docs/decisions/NNNN-titulo.md` no formato do README, numerando em sequência | M1 | M |
| 8 | T09 | `ask_decision` ponta a ponta | página recebe escolha e justificativa, grava o ADR e devolve a decisão; "não sei" devolve `needs_explanation` | T36 a T40 | G |
| 9 | T10 | `show_explanation` | mostra a explicação junto das opções e espera a decisão | T09 | M |
| 10 | T11 | Binário `archie-mcp` executável (`dist/index.js`) | `npm run build` gera arquivo com shebang; `npx archie-mcp` sobe por stdio | T07 | P |

## M3 a M7: plano do bot do Instagram, em revisão

Os marcos abaixo vêm do plano do bot (PR #2) e ainda citam ferramentas antigas (`registrar_decisao`, `listar_decisoes`). O README diz que tudo roda na máquina da pessoa, sem site hospedado, o que conflita com o webhook e o deploy. Ficam como estão até a pessoa decidir se o bot continua.

## M3: Armazenamento (`src/store`), provisório

| ID | Tarefa | Teste | Depende | Est. |
|---|---|---|---|---|
| T12 | Interface `DecisionStore` e versão em memória | salva, busca e lista decisões | M1 | P |
| T13 | Store em arquivo JSON | dados persistem entre duas instâncias | T12 | M |
| T14 | Escrita segura do arquivo | arquivo corrompido gera erro claro e não é sobrescrito | T13 | M |
| T15 | Ferramentas MCP passam a usar o store | decisão registrada aparece em `listar_decisoes` após reiniciar | T13, T10 | M |

## M4: Webhook do Instagram (`src/channels/instagram`), provisório

| ID | Tarefa | Teste | Depende | Est. |
|---|---|---|---|---|
| T16 | Servidor HTTP mínimo | `GET /health` responde 200 | - | P |
| T17 | Verificação do webhook (`hub.challenge`) | token correto devolve o desafio; token errado devolve 403 | T16 | P |
| T18 | Validação de `X-Hub-Signature-256` | assinatura inválida devolve 401; válida segue | T16 | M |
| T19 | Parser de evento de mensagem | payload da Meta vira `{ remetente, texto, idMensagem }` | T16 | M |
| T20 | Idempotência | mesmo `idMensagem` duas vezes é processado uma vez | T19 | M |

## M5: Conversa por DM, provisório

| ID | Tarefa | Teste | Depende | Est. |
|---|---|---|---|---|
| T21 | Formatar decisão como texto de DM | opções numeradas com trade-offs, cabendo no limite de tamanho | M1 | M |
| T22 | Interpretar a resposta (número ou texto) | "2" escolhe a segunda opção; texto inválido pede de novo | T21 | M |
| T23 | Máquina de estados: aguardando escolha, aguardando motivo, concluída | transições corretas por conversa | T22 | G |
| T24 | Registrar a resposta no store | ao concluir, escolha e motivo ficam salvos | T23, T12 | M |
| T25 | Simulação ponta a ponta sem rede | do webhook à resposta gravada, com cliente de envio falso | T20, T24 | G |

## M6: Envio pela Graph API, provisório

| ID | Tarefa | Teste | Depende | Est. |
|---|---|---|---|---|
| T26 | Configuração por variáveis de ambiente | falta de token gera erro explicando qual variável | - | P |
| T27 | Cliente de envio de mensagem | monta a requisição certa (URL, cabeçalhos, corpo) | T26 | M |
| T28 | Tratamento de erros e limite de taxa | erro 429 repete com espera; erro 4xx não repete | T27 | M |
| T29 | Janela de 24h | mensagem fora da janela não é enviada e é registrada | T27 | M |
| T30 | Teste manual em conta de desenvolvimento | roteiro documentado e executado uma vez | T25, T28 | M |

## M7: Operação, provisório

| ID | Tarefa | Teste / entrega | Depende | Est. |
|---|---|---|---|---|
| T31 | Logs estruturados sem dados sensíveis | token e texto das DMs não aparecem nos logs | M6 | M |
| T32 | `.env.example` e `.env` no `.gitignore` | arquivo de exemplo documenta todas as variáveis | T26 | P |
| T33 | README completo | instalação, configuração, uso e fluxo `.handoff/` | M6 | M |
| T34 | Dockerfile | imagem sobe e responde `/health` | T16 | M |
| T35 | Deploy com HTTPS e registro do webhook na Meta | webhook verificado pela Meta | T34, T17 | G |

## Fora do escopo por enquanto

- Comandos livres no bot (depende da decisão em aberto).
- Suporte a vários usuários e autenticação.
- Outros canais (WhatsApp, Telegram).

## Ordem sugerida

M1, depois M2, depois M3. M4 e M6 (T26) não dependem de M1 e podem andar em paralelo. M5 só começa com M1, M3 e M4 prontos. M7 fecha o projeto.
