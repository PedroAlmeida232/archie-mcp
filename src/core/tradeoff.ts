import { z } from "zod";

export const TradeOffSchema = z
  .object({
    opcaoId: z.string().trim().min(1),
    vantagens: z.array(z.string().trim().min(1)).default([]),
    desvantagens: z.array(z.string().trim().min(1)).default([]),
  })
  .refine((t) => t.vantagens.length + t.desvantagens.length > 0, {
    message: "informe ao menos uma vantagem ou desvantagem",
  });
