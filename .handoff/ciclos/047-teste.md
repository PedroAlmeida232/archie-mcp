# Ciclo 047: teste

**Comportamento (escolha "estrutura fixa"):** o `show_explanation` recusa uma explicação incompleta com erro claro para o agente e não abre a página, assim como o `ask_decision` recusa opção sem contra.
**Arquivo do teste:** `test/show-explanation.test.ts`
**Nome do teste:** `show_explanation de ponta a ponta > recusa explicação incompleta com erro claro, sem abrir a página`
**Por que falha hoje:** **não falha.** O `inputSchema` do ciclo 046 já usa o `ExplicacaoSchema`, e o SDK valida antes de chamar a ferramenta. O teste entra como proteção, como nos ciclos 008, 015 e 031. Para conferir que ele pega a regressão, troquei o `ExplicacaoSchema` por `z.any()` à mão: o teste ficou vermelho (a página abriu e a ferramenta ficou esperando: `TestTimeoutError`). Depois voltei o código.
**Fora do escopo deste ciclo:** mensagens próprias para os outros campos.
**Dúvidas para a pessoa:** nenhuma.
