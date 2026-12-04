import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { randomBytes } from "node:crypto";

export type Web = {
  url: string;
  fechar: () => Promise<void>;
};

export async function iniciarWeb(): Promise<Web> {
  const token = randomBytes(32).toString("hex");
  const servidor = createServer((_req, res) => {
    res.writeHead(200).end();
  });

  await new Promise<void>((pronto) => servidor.listen(0, "127.0.0.1", pronto));
  const { port } = servidor.address() as AddressInfo;

  return {
    url: `http://127.0.0.1:${port}/?token=${token}`,
    fechar: () =>
      new Promise<void>((fechado, falhou) =>
        servidor.close((erro) => (erro ? falhou(erro) : fechado())),
      ),
  };
}
