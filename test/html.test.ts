import { describe, it, expect } from "vitest";
import { assembleHtml } from "../src/html";

describe("assembleHtml", () => {
  it("returns valid HTML document", () => {
    const html = assembleHtml("<p>Hello</p>", "body { color: red; }", "Test");
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("<html");
    expect(html).toContain("</html>");
  });

  it("includes CSS in style tag", () => {
    const css = "body { font-size: 16px; }";
    const html = assembleHtml("<p>Hi</p>", css, "Test");
    expect(html).toContain("<style>");
    expect(html).toContain(css);
    expect(html).toContain("</style>");
  });

  it("wraps body in article.markdown-body", () => {
    const html = assembleHtml("<p>Content</p>", "", "Test");
    expect(html).toContain('<article class="markdown-body">');
    expect(html).toContain("<p>Content</p>");
    expect(html).toContain("</article>");
  });

  it("escapes title in head", () => {
    const html = assembleHtml("<p>Hi</p>", "", '<script>alert("xss")</script>');
    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>alert");
  });

  it("uses default title when none provided", () => {
    const html = assembleHtml("<p>Hi</p>", "");
    expect(html).toContain("<title>Document</title>");
  });
});
