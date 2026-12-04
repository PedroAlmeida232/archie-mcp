# Ciclo 038: teste

**Comportamento (backlog T40, README "um arquivo por decisão"):** `gravarAdr` cria a pasta se ela não existir, usa o próximo número depois do maior ADR que já está lá (inclusive os escritos à mão), ignora arquivos que não seguem o padrão `NNNN-*.md` e devolve o caminho gravado.
**Arquivo do teste:** `test/adr.test.ts`
**Nome do teste:** `ADR > grava em docs/decisions, criando a pasta e seguindo a numeração existente`
**Por que falha hoje:** `TypeError: gravarAdr is not a function`.
**Como o teste roda:** numa pasta temporária (`mkdtemp`), sem tocar no repositório. O `0007` escrito à mão prova que a numeração segue o maior número e não a contagem de arquivos.
**Fora do escopo deste ciclo:** duas gravações ao mesmo tempo, descobrir a raiz do projeto do usuário (T09).
**Dúvidas para a pessoa:** nenhuma.
