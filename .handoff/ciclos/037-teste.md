# Ciclo 037: teste

**Comportamento (backlog T40, README "docs/decisions/0001-titulo.md"):** o nome do arquivo do ADR é o número com 4 dígitos, um hífen e o título em minúsculas, sem acentos, com qualquer sequência de pontuação ou espaço virando um único hífen, e sem hífen nas pontas.
**Arquivo do teste:** `test/adr.test.ts`
**Nome do teste:** `ADR > monta o nome do arquivo com o número e o título sem acentos nem pontuação`
**Por que falha hoje:** `TypeError: nomeDoArquivo is not a function`.
**Fora do escopo deste ciclo:** título vazio depois da limpeza (ex.: só emojis), limite de tamanho do nome.
**Dúvidas para a pessoa:** nenhuma.
