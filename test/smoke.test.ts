import { describe, it, expect } from "vitest";
import { NAME } from "../src/index.js";

describe("projeto", () => {
  it("carrega o módulo principal", () => {
    expect(NAME).toBe("archie-mcp");
  });
});
