# Plano de desenvolvimento: archie-mcp + bot do Instagram

> Proposta para discussão. Premissa: o **archie-mcp** (servidor MCP que faz o agente parar nas decisões importantes, mostrar trade-offs e perguntar "por quê") ganha um **bot do Instagram** como canal de entrada/saída. A pessoa conversa por DM e o bot expõe o mesmo fluxo de decisão do servidor MCP.

## 1. Objetivo

Permitir que a pessoa receba, pelo Instagram, as perguntas de decisão do agente (opções + trade-offs), responda por DM e tenha o motivo da escolha registrado.

## 2. Arquitetura proposta

```
Instagram DM ──► Webhook (Meta) ──► Bot (adaptador) ──► Núcleo de decisões ◄── Servidor MCP ◄── Agente
                                         │                     │
                                   Graph API (envio)      Armazenamento (decisões + motivos)
```

- **Núcleo de decisões** (`src/core`): tipos `Decisao`, `Opcao`, `TradeOff`, `Resposta`; independente de canal. É a base do servidor MCP e do bot.
- **Servidor MCP** (`src/index.ts`): ferramentas como `registrar_decisao`, `perguntar_motivo`, `listar_decisoes`.
- **Adaptador Instagram** (`src/channels/instagram`): recebe webhook, valida assinatura, traduz DM para o núcleo e envia respostas pela Graph API.
- **Armazenamento** (`src/store`): começa em arquivo JSON, interface permite trocar por SQLite depois.

## 3. Marcos

Cada marco segue o fluxo TDD de três agentes já existente em `.handoff/` (um teste por vez) e vira um PR próprio.

1. **M1: Núcleo de decisões.** Tipos, validação com zod, serialização de uma decisão com opções e trade-offs. *Pronto quando:* testes unitários passam.
2. **M2: Ferramentas MCP.** Registrar `registrar_decisao` e `perguntar_motivo` no servidor via stdio. *Pronto quando:* um cliente MCP de teste chama as ferramentas.
3. **M3: Armazenamento.** Interface `DecisionStore` + implementação em arquivo. *Pronto quando:* decisão e motivo persistem entre execuções.
4. **M4: Webhook do Instagram.** Servidor HTTP com verificação do desafio (`hub.challenge`) e validação de `X-Hub-Signature-256`. *Pronto quando:* testes cobrem assinatura válida e inválida.
5. **M5: Conversa por DM.** Formatar uma decisão como mensagem (opções numeradas ou quick replies), interpretar a resposta e pedir o motivo. Máquina de estados por conversa. *Pronto quando:* simulação ponta a ponta sem rede.
6. **M6: Envio real pela Graph API.** Cliente com token por variável de ambiente, tratamento de erro e limites de taxa. *Pronto quando:* teste com cliente HTTP simulado, mais um teste manual em conta de desenvolvimento.
7. **M7: Operação.** Logs, `.env.example`, documentação no README (hoje ele só tem o título), Dockerfile e deploy com URL pública HTTPS para o webhook.

## 4. Pré-requisitos e decisões em aberto

- Conta **Instagram profissional** ligada a uma Página do Facebook e um app na **Meta for Developers** com o produto Instagram/Messenger.
- Permissões de mensagens (`instagram_manage_messages`) exigem **App Review** para uso fora de contas de teste. Isso pode levar dias; começar cedo.
- Regra da Meta: o bot só responde dentro de **24 horas** após a última mensagem da pessoa.
- Decisões para a pessoa:
  - Quem conversa com o bot: só você ou várias pessoas? (afeta autenticação e isolamento de dados)
  - Armazenamento: JSON basta no início ou já partir para SQLite?
  - Hospedagem do webhook: VPS, Fly.io, Cloud Run ou túnel (ngrok) no começo?
  - O bot deve só notificar/perguntar, ou também aceitar comandos livres?

## 5. Riscos

- **Aprovação da Meta** atrasar o uso real: mitigar usando contas de teste/desenvolvimento nos marcos M4–M6.
- **Mudanças na Graph API**: isolar tudo em `src/channels/instagram` e fixar a versão da API.
- **Vazamento de token**: só por variável de ambiente, nunca no repositório; `.env` já deve entrar no `.gitignore`.
- **Mensagens duplicadas do webhook**: tornar o tratamento idempotente (guardar o ID da mensagem).

## 6. Qualidade

- `npm run typecheck` e `npm test` no CI (já existe em `.github/workflows/ci.yml`).
- Nenhum teste depende de rede ou de credenciais reais; a API da Meta é sempre simulada.
- Um PR por marco, revisão no fluxo de `.handoff/`.

## 7. Próximo passo

Aprovando este plano, começar pelo **M1** (núcleo de decisões) com o primeiro ciclo de teste em `.handoff/ciclos/001-teste.md`.
