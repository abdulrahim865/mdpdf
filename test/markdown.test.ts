import { describe, it, expect } from "vitest";
import { renderMarkdown } from "../src/markdown";

describe("renderMarkdown", () => {
  it("renders headings", () => {
    const html = renderMarkdown("# Hello");
    expect(html).toContain("<h1>Hello</h1>");
  });

  it("renders bold and italic", () => {
    const html = renderMarkdown("**bold** and *italic*");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain("<em>italic</em>");
  });

  it("renders code blocks with highlighting", () => {
    const md = '```javascript\nconst x = 1;\n```';
    const html = renderMarkdown(md);
    expect(html).toContain("<pre>");
    expect(html).toContain("<code");
    expect(html).toContain("hljs");
  });

  it("renders inline code", () => {
    const html = renderMarkdown("Use `foo()` here");
    expect(html).toContain("<code>foo()</code>");
  });

  it("renders tables", () => {
    const md = "| A | B |\n|---|---|\n| 1 | 2 |";
    const html = renderMarkdown(md);
    expect(html).toContain("<table>");
    expect(html).toContain("<th>A</th>");
    expect(html).toContain("<td>1</td>");
  });

  it("renders blockquotes", () => {
    const html = renderMarkdown("> A wise quote");
    expect(html).toContain("<blockquote>");
  });

  it("renders unordered lists", () => {
    const html = renderMarkdown("- one\n- two");
    expect(html).toContain("<ul>");
    expect(html).toContain("<li>one</li>");
  });

  it("renders ordered lists", () => {
    const html = renderMarkdown("1. first\n2. second");
    expect(html).toContain("<ol>");
  });

  it("renders links", () => {
    const html = renderMarkdown("[Google](https://google.com)");
    expect(html).toContain('<a href="https://google.com">Google</a>');
  });

  it("renders images", () => {
    const html = renderMarkdown("![alt](image.png)");
    expect(html).toContain('<img src="image.png" alt="alt">');
  });

  it("renders horizontal rules", () => {
    const html = renderMarkdown("---");
    expect(html).toContain("<hr>");
  });
});
