---
title: Full Featured Document
---

# Full Featured Document

This document exercises **all** major Markdown features.

## Code Blocks

Inline code: `const x = 42;`

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
  return true;
}
```

```python
def fibonacci(n):
    """Return the nth Fibonacci number."""
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)
```

## Tables

| Feature    | Status | Notes                |
|------------|--------|----------------------|
| Headings   | Done   | h1 through h6        |
| Code       | Done   | Inline and fenced    |
| Tables     | Done   | With alignment       |
| Blockquotes| Done   | Nested too           |

## Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

## Lists

### Unordered

- First item
  - Nested item A
  - Nested item B
- Second item
- Third item

### Ordered

1. Step one
2. Step two
3. Step three

## Horizontal Rule

---

## Emphasis

This is **bold**, this is *italic*, and this is ***bold italic***.

This is ~~strikethrough~~ text.

## Links

Visit [GitHub](https://github.com) for more info.

## Images

![Placeholder](https://via.placeholder.com/300x100.png?text=mdpdf+test)

## End

That concludes the full-featured test document.
