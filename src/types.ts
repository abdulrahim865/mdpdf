export type PageFormat =
  | "a4"
  | "letter"
  | "legal"
  | "tabloid"
  | "a3"
  | "a5";

export interface Margins {
  top: string;
  right: string;
  bottom: string;
  left: string;
}

export interface MdpdfConfig {
  input: string;
  output: string;
  css?: string;
  format: PageFormat;
  margins: Margins;
  landscape: boolean;
  scale: number;
  headerTemplate?: string;
  footerTemplate?: string;
}

export interface FrontMatter {
  title?: string;
  css?: string;
  format?: PageFormat;
  margins?: Partial<Margins>;
  landscape?: boolean;
  scale?: number;
  headerTemplate?: string;
  footerTemplate?: string;
}

export interface ConversionResult {
  outputPath: string;
  pageCount: number;
}
