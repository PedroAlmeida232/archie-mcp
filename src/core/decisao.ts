import { z } from "zod";
import { OpcaoSchema } from "./opcao.js";
import { TradeOffSchema } from "./tradeoff.js";

export const DecisaoSchema = z
  .object({
    pergunta: z.string().trim().min(1),
    opcoes: z.array(OpcaoSchema).min(2),
    tradeoffs: z.array(TradeOffSchema).default([]),
  })
  .refine((d) => new Set(d.opcoes.map((o) => o.id)).size === d.opcoes.length, {
    message: "os ids das opções precisam ser únicos",
    path: ["opcoes"],
  });
