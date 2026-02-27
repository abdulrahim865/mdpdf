import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { MdpdfConfig, FrontMatter, ConversionResult } from "./types";
import { resolveConfig, CliOptions } from "./config";
import { renderMarkdown } from "./markdown";
import { loadStyles } from "./styles";
import { assembleHtml } from "./html";
import { generatePdf } from "./pdf";

export async function convert(cliOpts: CliOptions): Promise<ConversionResult> {
  const inputPath = path.resolve(cliOpts.input);

  if (!fs.existsSync(inputPath)) {
    throw new Error(`Input file not found: ${inputPath}`);
  }

  const raw = fs.readFileSync(inputPath, "utf-8");

  // Parse front-matter
  const { data, content } = matter(raw);
  const frontMatter = data as FrontMatter;

  // Resolve final config (CLI > front-matter > defaults)
  const config: MdpdfConfig = resolveConfig(cliOpts, frontMatter);

  // Render markdown to HTML fragment
  const htmlBody = renderMarkdown(content);

  // Load CSS (default + hljs + custom)
  const css = loadStyles(config.css);

  // Determine title from front-matter or filename
  const title = frontMatter.title || path.basename(inputPath, ".md");

  // Assemble full HTML document
  const html = assembleHtml(htmlBody, css, title);

  // Generate PDF via Puppeteer
  const pdfBuffer = await generatePdf(html, config);

  // Ensure output directory exists
  const outputDir = path.dirname(config.output);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Write PDF to disk
  fs.writeFileSync(config.output, pdfBuffer);

  // Estimate page count (rough: ~3000 chars per page)
  const pageCount = Math.max(1, Math.ceil(content.length / 3000));

  return {
    outputPath: config.output,
    pageCount,
  };
}
