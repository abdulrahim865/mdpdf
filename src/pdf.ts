import puppeteer from "puppeteer";
import { MdpdfConfig } from "./types";

export async function generatePdf(
  html: string,
  config: MdpdfConfig
): Promise<Buffer> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: ["load", "networkidle0"] });

    const pdfOptions: Record<string, unknown> = {
      format: config.format,
      margin: config.margins,
      landscape: config.landscape,
      scale: config.scale,
      printBackground: true,
    };

    if (config.headerTemplate || config.footerTemplate) {
      pdfOptions.displayHeaderFooter = true;
      if (config.headerTemplate) {
        pdfOptions.headerTemplate = config.headerTemplate;
      }
      if (config.footerTemplate) {
        pdfOptions.footerTemplate = config.footerTemplate;
      }
    }

    const pdfBuffer = await page.pdf(pdfOptions);

    return Buffer.from(pdfBuffer);
  } finally {
    await browser.close();
  }
}
