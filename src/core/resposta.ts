import { z } from "zod";

export function criarRespostaSchema(decisao: { opcoes: { id: string }[] }) {
  const ids = decisao.opcoes.map((o) => o.id);

  return z.object({
    opcaoId: z.string().refine((id) => ids.includes(id), {
      message: "a opção escolhida não existe nesta decisão",
    }),
    motivo: z.string().trim().min(1),
  });
}
