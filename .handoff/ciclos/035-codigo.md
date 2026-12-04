# Ciclo 035: código

**Arquivos alterados:** `src/pages.ts`
**O que foi implementado:** `paginaDecisao` aceita `{ acao }` (opcional; vazio envia para a própria URL). As opções ficam dentro de um `<form method="post">`, cada uma com um radio `opcaoId` obrigatório no título. Depois vêm a seção "Por que esta opção?", com a pergunta de reflexão e o `textarea` `motivo` obrigatório, e os botões "Decidir" e "Não sei".
**Resultado:** `npm test` passou (36 testes) e `npm run typecheck` passou. O teste não foi alterado. Na primeira tentativa o `textarea` tinha `id`, `rows` e `cols` e não batia com o teste. Tirei os atributos e envolvi o campo num `<label>`, em vez de mudar o teste.
**Conferido no navegador:** gerei a página com a decisão de exemplo e tirei um print no Chromium (compartilhado na conversa do projeto, não versionado). Tudo aparece e os radios começam desmarcados.
**O que ficou de fora de propósito:** CSS, tratamento do envio.
**Dúvidas para a pessoa:** nenhuma.
