import { z } from "zod";
import { OpcaoSchema } from "./opcao.js";
import { TradeOffSchema } from "./tradeoff.js";

export const DecisaoSchema = z.object({
  pergunta: z.string(),
  opcoes: z.array(OpcaoSchema).min(2),
  tradeoffs: z.array(TradeOffSchema).default([]),
});
