import { z } from "zod";

export const OpcaoSchema = z.object({
  id: z.string(),
  titulo: z.string(),
  descricao: z.string().optional(),
});
