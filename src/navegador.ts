import { spawn } from "node:child_process";

// Abre a URL no navegador padrão do sistema, sem esperar e sem passar por um shell.
export function abrirNoNavegador(url: string): void {
  const [comando, args] =
    process.platform === "darwin"
      ? ["open", [url]]
      : process.platform === "win32"
        ? ["rundll32", ["url.dll,FileProtocolHandler", url]]
        : ["xdg-open", [url]];
  const processo = spawn(comando, args, { detached: true, stdio: "ignore" });
  processo.on("error", () => {
    // Sem navegador disponível: a URL também vai para o stderr (ver ask-decision).
  });
  processo.unref();
}
