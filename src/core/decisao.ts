import { z } from "zod";
import { OpcaoSchema } from "./opcao.js";
import { TradeOffSchema } from "./tradeoff.js";

export const DecisaoSchema = z
  .object({
    pergunta: z.string(),
    contexto: z.string().trim().min(1),
    recomendacao: z.string().trim().min(1),
    perguntaReflexao: z.string().trim().min(1),
    opcoes: z
      .array(OpcaoSchema)
      .min(2, { message: "a decisão precisa de pelo menos duas opções" }),
    tradeoffs: z.array(TradeOffSchema),
  })
  .superRefine((decisao, ctx) => {
    const ids = decisao.opcoes.map((o) => o.id);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        path: ["opcoes"],
        message: "os ids das opções precisam ser únicos",
      });
    }

    if (!ids.includes(decisao.recomendacao)) {
      ctx.addIssue({
        code: "custom",
        path: ["recomendacao"],
        message: `a recomendação "${decisao.recomendacao}" não é uma das opções`,
      });
    }

    for (const opcao of decisao.opcoes) {
      const temContra = decisao.tradeoffs.some(
        (t) => t.opcaoId === opcao.id && t.desvantagens.length > 0,
      );
      if (!temContra) {
        ctx.addIssue({
          code: "custom",
          path: ["tradeoffs"],
          message: `a opção "${opcao.id}" precisa de ao menos uma desvantagem`,
        });
      }
    }
  });

export type Decisao = z.infer<typeof DecisaoSchema>;
