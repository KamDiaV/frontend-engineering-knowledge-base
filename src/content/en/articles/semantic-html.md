## What is semantic HTML?

Semantic HTML means using elements according to their meaning and purpose rather than only for visual presentation.

For example:

- `nav` is used for primary navigation;
- `main` contains the primary content of the page;
- `article` represents independent content;
- `footer` contains concluding information for a page or section.

## Why semantic HTML matters

Semantic markup makes document structure understandable to browsers, search engines, assistive technologies and other developers.

Main benefits:

- improves accessibility;
- makes code easier to understand;
- helps search engines understand page structure;
- simplifies project maintenance;
- improves navigation for screen-reader users.

## Common semantic elements

| Element | Purpose |
| --- | --- |
| `header` | Introductory content for a page or section |
| `nav` | Primary navigation |
| `main` | Main unique page content |
| `section` | Thematic document section |
| `article` | Independent content |
| `aside` | Related or supplementary content |
| `footer` | Concluding content for a page or section |

## Example structure

```html
<header>
  <nav aria-label="Main navigation">
    <a href="/">Home</a>
    <a href="/articles">Articles</a>
  </nav>
</header>

<main>
  <article>
    <h1>Semantic HTML</h1>
    <p>Article content...</p>
  </article>
</main>

<footer>
  <p>© 2026 Frontend KB</p>
</footer>
```

## When to use div

The `div` element is not bad or obsolete. Use it when a block has no independent semantic meaning and is needed only for grouping or styling.

Do not replace every `div` with `section`. A `section` is appropriate when the block represents a distinct thematic section and usually has its own heading.

## Semantic HTML and accessibility

Semantic elements communicate the structure of a page to assistive technologies.

For example, a screen-reader user can quickly navigate to:

- the main `main` landmark;
- the `nav` navigation;
- independent `article` elements.

> Choose an appropriate native HTML element first. Use ARIA only when native HTML is insufficient.

## Common mistakes

- using `div` instead of `button` for interactive controls;
- adding `section` to every visual block without considering meaning;
- using multiple `main` elements;
- omitting headings from thematic sections;
- adding a `role` that duplicates an element’s native role.

## Interview question

**What is semantic HTML and what advantages does it provide compared with using only `div` and `span`?**

Semantic HTML uses elements according to their meaning. It makes document structure clearer to developers, search engines and assistive technologies, improves accessibility and simplifies maintenance.