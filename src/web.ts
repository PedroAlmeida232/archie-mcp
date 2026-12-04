import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { randomBytes, timingSafeEqual } from "node:crypto";

export type Web = {
  url: string;
  fechar: () => Promise<void>;
};

export type Tratador = (
  req: IncomingMessage,
  res: ServerResponse,
) => void | Promise<void>;

export async function iniciarWeb({
  tratar = (_req, res) => {
    res.writeHead(200).end();
  },
}: { tratar?: Tratador } = {}): Promise<Web> {
  const token = randomBytes(32).toString("hex");
  const servidor = createServer((req, res) => {
    const recebido = new URL(req.url ?? "/", "http://127.0.0.1").searchParams.get("token");
    if (!tokenConfere(recebido, token)) {
      res.writeHead(403).end();
      return;
    }
    Promise.resolve(tratar(req, res)).catch(() => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
  });

  await new Promise<void>((pronto) => servidor.listen(0, "127.0.0.1", pronto));
  const { port } = servidor.address() as AddressInfo;

  return {
    url: `http://127.0.0.1:${port}/?token=${token}`,
    fechar: () =>
      new Promise<void>((fechado, falhou) => {
        servidor.close((erro) => (erro ? falhou(erro) : fechado()));
        servidor.closeAllConnections();
      }),
  };
}

function tokenConfere(recebido: string | null, esperado: string): boolean {
  if (recebido === null) return false;
  const a = Buffer.from(recebido);
  const b = Buffer.from(esperado);
  return a.length === b.length && timingSafeEqual(a, b);
}
