# Emerging Threat Program

> **This is a placeholder file.** Edit `public/strategies/attack-surface/emerging-threats.md` to write the actual strategy doc. Standard markdown is supported — headings, lists, code blocks, links, tables, blockquotes, all of it.

## Why this is here

This page exists to demonstrate that the renderer works. Anything you write in the markdown file shows up here in the hub's typography, with the breadcrumb and footer wired in for you.

## How to add another one

1. Add a `Resource` to a domain in `src/domains.ts` with `internalHref: '#/d/<domain>/<slug>'` and `status: 'shipped'`
2. Drop a file at `public/strategies/<domain>/<slug>.md`
3. The card on the domain page becomes a "read →" link

## What renders

Paragraphs, **bold**, *italic*, and `inline code` all work normally.

- Bulleted lists
- like this
- render as expected

| Column A | Column B |
|---|---|
| Tables work too | with GFM |
| Cell | Cell |

```ts
// fenced code blocks render with the dark palette
const example = "syntax highlighting could be added later if useful";
```

> Blockquotes look like this — slightly dimmer, italic, with a left rule.

[External links](https://linkedin.com/in/tannguyen281) open in the same tab unless they're explicitly `target="_blank"` in raw HTML.

---

Delete everything above and write the actual program.
