import { z } from "zod";

const texto = z.string().trim().min(1);

export const ExplicacaoSchema = z.object({
  conceitos: z
    .array(z.object({ termo: texto, definicao: texto }))
    .min(1, { message: "a explicação precisa de pelo menos um conceito" }),
  diferencas: texto,
  relacaoComProjeto: texto,
  diagrama: texto,
});

export type Explicacao = z.infer<typeof ExplicacaoSchema>;
