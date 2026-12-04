# Fluxo dos três agentes (TDD)

O trabalho passa por três agentes, sempre **um teste por vez**. Os agentes não conversam entre si:
cada um lê e escreve arquivos nesta pasta, e **a pessoa decide cada passagem** (aprova, pede ajuste ou manda parar).

```
especificação ──► [1 Testes] ──► pessoa ──► [2 Código] ──► pessoa ──► [3 Revisão] ──► pessoa ──► próximo teste
```

## Arquivos

Cada ciclo recebe um número (`001`, `002`, ...) e gera até três arquivos em `.handoff/ciclos/`:

| Arquivo | Escrito por | Lido por | Conteúdo |
|---|---|---|---|
| `NNN-teste.md` | Agente de testes | Agente de código | O comportamento, o teste escrito e por que ele falha hoje |
| `NNN-codigo.md` | Agente de código | Agente de revisão | O que foi implementado e o que foi deixado de fora |
| `NNN-revisao.md` | Agente de revisão | Pessoa e agente de código | Problemas encontrados, com gravidade, ou aprovação |

Os modelos estão em `.handoff/templates/`. Copie o modelo, preencha e salve em `.handoff/ciclos/`.

## Passagens (a pessoa decide)

1. **Testes → Código:** a pessoa lê o teste e confirma que ele descreve o comportamento certo.
2. **Código → Revisão:** a pessoa confere que o teste passa e que só o mínimo foi implementado.
3. **Revisão → próximo ciclo:** a pessoa decide quais apontamentos viram correção agora e quais ficam para depois.

Cada agente termina o seu turno dizendo qual arquivo escreveu e **para**. Ninguém avança sozinho.

## Regra do Pull Request

**Um PR só pode ser aberto (ou sair de rascunho) quando houver, para cada ciclo incluído, os três fluxos completos:**

1. **Criação dos testes:** `NNN-teste.md` e o teste em `test/`.
2. **Desenvolvimento:** `NNN-codigo.md` e o código em `src/`, com `npm test` e `npm run typecheck` passando.
3. **Revisão do código:** `NNN-revisao.md` com veredito.

Consequências:
- Nada de push com teste vermelho em PR aberto: o trabalho em andamento fica local, ou em PR de rascunho (*draft*).
- O ciclo de teste do próximo comportamento só entra no PR junto com o seu código e a sua revisão.
- A lista de verificação está em `.github/pull_request_template.md`; o PR só é mergeado com a lista marcada.

## Regras comuns

- Um teste por vez. Nada de escrever vários testes de uma vez.
- A fonte da verdade é a especificação no README do projeto. Se ela estiver ambígua, o agente pergunta à pessoa em vez de decidir.
- Comandos de verificação: `npm run typecheck` e `npm test`.
- Instruções de cada papel: `.handoff/agents/`.
