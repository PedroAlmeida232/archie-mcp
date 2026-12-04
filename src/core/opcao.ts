import { z } from "zod";

export const OpcaoSchema = z.object({
  id: z.string().trim().min(1),
  titulo: z.string().trim().min(1),
  descricao: z.string().optional(),
});
