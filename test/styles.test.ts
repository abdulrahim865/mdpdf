import { describe, it, expect } from "vitest";
import path from "path";
import { loadStyles } from "../src/styles";

describe("loadStyles", () => {
  it("loads default and hljs styles", () => {
    const css = loadStyles();
    expect(css).toContain(".markdown-body");
    expect(css).toContain(".hljs");
  });

  it("appends custom CSS when provided", () => {
    const customPath = path.join(__dirname, "fixtures", "custom.css");
    const css = loadStyles(customPath);
    expect(css).toContain(".markdown-body");
    expect(css).toContain(".hljs");
    expect(css).toContain("Georgia");
  });

  it("throws when custom CSS file does not exist", () => {
    expect(() => loadStyles("/nonexistent/file.css")).toThrow();
  });
});
