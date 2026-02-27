import MarkdownIt from "markdown-it";
import highlightjs from "markdown-it-highlightjs";

const md: MarkdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

md.use(highlightjs);

export function renderMarkdown(markdownContent: string): string {
  return md.render(markdownContent);
}
