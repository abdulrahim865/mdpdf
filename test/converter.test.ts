import { describe, it, expect, afterEach } from "vitest";
import fs from "fs";
import path from "path";
import { convert } from "../src/converter";

const fixturesDir = path.join(__dirname, "fixtures");
const outputDir = path.join(__dirname, "output");

function cleanup() {
  if (fs.existsSync(outputDir)) {
    fs.rmSync(outputDir, { recursive: true });
  }
}

describe("convert", () => {
  afterEach(cleanup);

  it("converts basic markdown to PDF", async () => {
    const outputPath = path.join(outputDir, "basic.pdf");
    const result = await convert({
      input: path.join(fixturesDir, "basic.md"),
      output: outputPath,
    });

    expect(result.outputPath).toBe(outputPath);
    expect(fs.existsSync(outputPath)).toBe(true);

    const stat = fs.statSync(outputPath);
    expect(stat.size).toBeGreaterThan(0);
  }, 60000);

  it("converts full-featured markdown to PDF", async () => {
    const outputPath = path.join(outputDir, "full-featured.pdf");
    const result = await convert({
      input: path.join(fixturesDir, "full-featured.md"),
      output: outputPath,
    });

    expect(result.outputPath).toBe(outputPath);
    expect(fs.existsSync(outputPath)).toBe(true);
  }, 60000);

  it("applies custom CSS", async () => {
    const outputPath = path.join(outputDir, "custom-styled.pdf");
    const result = await convert({
      input: path.join(fixturesDir, "basic.md"),
      output: outputPath,
      css: path.join(fixturesDir, "custom.css"),
    });

    expect(result.outputPath).toBe(outputPath);
    expect(fs.existsSync(outputPath)).toBe(true);
  }, 30000);

  it("throws when input file does not exist", async () => {
    await expect(
      convert({ input: "/nonexistent/file.md" })
    ).rejects.toThrow("Input file not found");
  });

  it("creates output directory if it doesn't exist", async () => {
    const outputPath = path.join(outputDir, "nested", "dir", "output.pdf");
    await convert({
      input: path.join(fixturesDir, "basic.md"),
      output: outputPath,
    });

    expect(fs.existsSync(outputPath)).toBe(true);
  }, 30000);
});
