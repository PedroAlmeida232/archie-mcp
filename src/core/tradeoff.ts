import { z } from "zod";

export const TradeOffSchema = z
  .object({
    opcaoId: z.string(),
    vantagens: z.array(z.string()).default([]),
    desvantagens: z.array(z.string()).default([]),
  })
  .refine((t) => t.vantagens.length + t.desvantagens.length > 0, {
    message: "informe ao menos uma vantagem ou desvantagem",
  });
