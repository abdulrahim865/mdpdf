import { Command } from "commander";
import { convert } from "./converter";
import { CliOptions } from "./config";

const program = new Command();

program
  .name("mdpdf")
  .description("Convert Markdown files to styled PDFs")
  .version("1.0.0")
  .argument("<input>", "Input Markdown file")
  .option("-o, --output <path>", "Output PDF path (default: <input>.pdf)")
  .option("-s, --css <path>", "Custom CSS file to override defaults")
  .option("-f, --format <format>", "Page format (a4, letter, legal, etc.)", "a4")
  .option("-m, --margin <size>", "Set all margins (e.g., 20mm)")
  .option("--margin-top <size>", "Top margin")
  .option("--margin-right <size>", "Right margin")
  .option("--margin-bottom <size>", "Bottom margin")
  .option("--margin-left <size>", "Left margin")
  .option("-l, --landscape", "Landscape orientation", false)
  .option("--scale <number>", "Scale factor (0.1–2)", parseFloat)
  .option("--header <html>", "Header HTML template")
  .option("--footer <html>", "Footer HTML template")
  .action(async (input: string, opts: Record<string, unknown>) => {
    const cliOpts: CliOptions = {
      input,
      output: opts.output as string | undefined,
      css: opts.css as string | undefined,
      format: opts.format as string | undefined,
      margin: opts.margin as string | undefined,
      marginTop: opts.marginTop as string | undefined,
      marginRight: opts.marginRight as string | undefined,
      marginBottom: opts.marginBottom as string | undefined,
      marginLeft: opts.marginLeft as string | undefined,
      landscape: opts.landscape as boolean | undefined,
      scale: opts.scale as number | undefined,
      header: opts.header as string | undefined,
      footer: opts.footer as string | undefined,
    };

    try {
      const result = await convert(cliOpts);
      console.log(`PDF created: ${result.outputPath}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`Error: ${message}`);
      process.exit(1);
    }
  });

program.parse();
