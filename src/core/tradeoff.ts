import { z } from "zod";

const Item = z.string().trim().min(1);

export const TradeOffSchema = z
  .object({
    opcaoId: z.string(),
    vantagens: z.array(Item).default([]),
    desvantagens: z.array(Item).default([]),
  })
  .refine((t) => t.vantagens.length + t.desvantagens.length > 0, {
    message: "informe ao menos uma vantagem ou desvantagem",
  });
