# Ciclo 001: teste

**Comportamento (da especificação):** "Pelo menos duas opções por decisão."
**Arquivo do teste:** `test/schema.test.ts`
**Nome do teste:** recusa uma decisão com menos de duas opções
**Por que falha hoje:** `src/schema.ts` ainda não existe, então o import de `AskDecisionInput` falha.
**Fora do escopo deste ciclo:** exigir um contra por opção, justificativa obrigatória, outros campos.
**Dúvidas para a pessoa:** nenhuma.
