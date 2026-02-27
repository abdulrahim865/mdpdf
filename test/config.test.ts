import { describe, it, expect } from "vitest";
import path from "path";
import { resolveConfig, DEFAULTS } from "../src/config";

describe("resolveConfig", () => {
  it("uses defaults when no overrides given", () => {
    const config = resolveConfig({ input: "test.md" });
    expect(config.format).toBe("a4");
    expect(config.landscape).toBe(false);
    expect(config.scale).toBe(1);
    expect(config.margins).toEqual(DEFAULTS.margins);
  });

  it("derives output from input when not specified", () => {
    const config = resolveConfig({ input: "docs/readme.md" });
    expect(config.output).toMatch(/readme\.pdf$/);
  });

  it("uses explicit output path", () => {
    const config = resolveConfig({ input: "test.md", output: "out.pdf" });
    expect(config.output).toBe(path.resolve("out.pdf"));
  });

  it("applies CLI format override", () => {
    const config = resolveConfig({ input: "test.md", format: "letter" });
    expect(config.format).toBe("letter");
  });

  it("applies uniform margin", () => {
    const config = resolveConfig({ input: "test.md", margin: "10mm" });
    expect(config.margins).toEqual({
      top: "10mm",
      right: "10mm",
      bottom: "10mm",
      left: "10mm",
    });
  });

  it("applies individual margin overrides", () => {
    const config = resolveConfig({
      input: "test.md",
      marginTop: "5mm",
      marginBottom: "15mm",
    });
    expect(config.margins.top).toBe("5mm");
    expect(config.margins.bottom).toBe("15mm");
    expect(config.margins.right).toBe("20mm"); // default
  });

  it("CLI overrides front-matter", () => {
    const config = resolveConfig(
      { input: "test.md", format: "letter" },
      { format: "legal" }
    );
    expect(config.format).toBe("letter");
  });

  it("applies front-matter when CLI has no override", () => {
    const config = resolveConfig({ input: "test.md" }, { format: "legal" });
    expect(config.format).toBe("legal");
  });

  it("applies landscape option", () => {
    const config = resolveConfig({ input: "test.md", landscape: true });
    expect(config.landscape).toBe(true);
  });

  it("applies scale option", () => {
    const config = resolveConfig({ input: "test.md", scale: 0.8 });
    expect(config.scale).toBe(0.8);
  });
});
