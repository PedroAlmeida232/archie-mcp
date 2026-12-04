import { z } from "zod";
import { OpcaoSchema } from "./opcao.js";

export const DecisaoSchema = z.object({
  pergunta: z.string(),
  opcoes: z.array(OpcaoSchema).min(2),
});
