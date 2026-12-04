# Ciclo 036: teste

**Comportamento (backlog T40, README "Exemplo de ADR gerado"):** a partir da decisão e da resposta, gera o markdown do ADR com número de 4 dígitos, data, status, contexto, opções consideradas, decisão, justificativa e consequências.
**Arquivo do teste:** `test/adr.test.ts`
**Nome do teste:** `ADR > gera o markdown no formato do README a partir da decisão e da resposta`
**Por que falha hoje:** `Cannot find module '../src/adr.js'`. O módulo ainda não existe (vermelho esperado para o primeiro teste de módulo novo).
**Contrato que o teste fixa:** `src/adr.ts` exporta `gerarAdr({ numero, data, decisao, resposta })`, uma função pura que devolve uma string. O teste compara o texto inteiro, para o formato ficar explícito e revisável. Escolhas que o README deixa em aberto:
- O título é a pergunta da decisão.
- "Decisão" traz a opção escolhida e a recomendação do agente, para ficar registrado quando a pessoa a contrariou.
- "Justificativa" traz a pergunta de reflexão e o texto da pessoa.
- "Consequências" são os contras da opção escolhida: é o que a pessoa aceitou ao escolher.
A resposta escolhe `b` (diferente da recomendação `a`) para que o teste pegue uma troca entre as duas.
**Fora do escopo deste ciclo:** nome do arquivo (037), gravação (038).
**Dúvidas para a pessoa:** as escolhas acima para título e consequências fazem sentido?
