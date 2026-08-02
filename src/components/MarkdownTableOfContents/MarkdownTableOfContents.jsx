function MarkdownTableOfContents({
  title,
  headings,
}) {
  if (!headings.length) {
    return null;
  }

  return (
    <nav
      className="markdown-toc"
      aria-labelledby="markdown-toc-title"
    >
      <h2
        className="markdown-toc__title"
        id="markdown-toc-title"
      >
        {title}
      </h2>

      <ol className="markdown-toc__list">
        {headings.map((heading) => (
          <li
            className="markdown-toc__item"
            key={heading.id}
          >
            <a
              className="markdown-toc__link"
              href={`#${heading.id}`}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default MarkdownTableOfContents;