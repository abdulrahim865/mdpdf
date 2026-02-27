import path from "path";
import { MdpdfConfig, FrontMatter, Margins, PageFormat } from "./types";

const DEFAULT_MARGIN = "20mm";

export const DEFAULTS: Omit<MdpdfConfig, "input" | "output"> = {
  format: "a4",
  margins: {
    top: DEFAULT_MARGIN,
    right: DEFAULT_MARGIN,
    bottom: DEFAULT_MARGIN,
    left: DEFAULT_MARGIN,
  },
  landscape: false,
  scale: 1,
};

export interface CliOptions {
  input: string;
  output?: string;
  css?: string;
  format?: string;
  margin?: string;
  marginTop?: string;
  marginRight?: string;
  marginBottom?: string;
  marginLeft?: string;
  landscape?: boolean;
  scale?: number;
  header?: string;
  footer?: string;
}

export function resolveConfig(
  cliOpts: CliOptions,
  frontMatter?: FrontMatter
): MdpdfConfig {
  const input = path.resolve(cliOpts.input);
  const output = cliOpts.output
    ? path.resolve(cliOpts.output)
    : input.replace(/\.md$/i, ".pdf");

  // Start with defaults
  let margins: Margins = { ...DEFAULTS.margins };
  let format: PageFormat = DEFAULTS.format;
  let landscape = DEFAULTS.landscape;
  let scale = DEFAULTS.scale;
  let css = cliOpts.css;
  let headerTemplate = cliOpts.header;
  let footerTemplate = cliOpts.footer;

  // Apply front-matter overrides
  if (frontMatter) {
    if (frontMatter.format) format = frontMatter.format;
    if (frontMatter.landscape !== undefined) landscape = frontMatter.landscape;
    if (frontMatter.scale !== undefined) scale = frontMatter.scale;
    if (frontMatter.css && !css) css = frontMatter.css;
    if (frontMatter.headerTemplate) headerTemplate = frontMatter.headerTemplate;
    if (frontMatter.footerTemplate) footerTemplate = frontMatter.footerTemplate;
    if (frontMatter.margins) {
      margins = { ...margins, ...frontMatter.margins };
    }
  }

  // Apply CLI overrides (CLI takes precedence over front-matter)
  if (cliOpts.format) format = cliOpts.format as PageFormat;
  if (cliOpts.landscape !== undefined) landscape = cliOpts.landscape;
  if (cliOpts.scale !== undefined) scale = cliOpts.scale;

  // Uniform margin shorthand
  if (cliOpts.margin) {
    margins = {
      top: cliOpts.margin,
      right: cliOpts.margin,
      bottom: cliOpts.margin,
      left: cliOpts.margin,
    };
  }

  // Individual margin overrides
  if (cliOpts.marginTop) margins.top = cliOpts.marginTop;
  if (cliOpts.marginRight) margins.right = cliOpts.marginRight;
  if (cliOpts.marginBottom) margins.bottom = cliOpts.marginBottom;
  if (cliOpts.marginLeft) margins.left = cliOpts.marginLeft;

  return {
    input,
    output,
    css,
    format,
    margins,
    landscape,
    scale,
    headerTemplate,
    footerTemplate,
  };
}
