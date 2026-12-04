import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { criarServidor, type OpcoesServidor } from "../src/server.js";

// Ajudantes dos testes de ponta a ponta das ferramentas MCP.
export async function conectar(opcoes: OpcoesServidor) {
  const [transporteCliente, transporteServidor] =
    InMemoryTransport.createLinkedPair();
  const cliente = new Client({ name: "cliente-de-teste", version: "0.0.0" });
  await criarServidor(opcoes).connect(transporteServidor);
  await cliente.connect(transporteCliente);
  return cliente;
}

export async function pastaTemporaria() {
  return join(await mkdtemp(join(tmpdir(), "archie-ask-")), "docs", "decisions");
}

export function enviar(url: string, campos: Record<string, string>) {
  return fetch(url, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(campos),
  });
}

export function textoDe(resultado: Awaited<ReturnType<Client["callTool"]>>) {
  const [primeiro] = resultado.content as { type: string; text: string }[];
  return primeiro?.text ?? "";
}
