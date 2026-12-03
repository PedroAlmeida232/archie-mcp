import { z } from "zod";

export const OpcaoSchema = z.object({
  titulo: z.string(),
});
