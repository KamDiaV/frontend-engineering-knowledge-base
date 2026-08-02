function TableOfContents({ sections }) {
  return (
    <nav
      className="table-of-contents"
      aria-labelledby="table-of-contents-title"
    >
      <h2
        className="table-of-contents__title"
        id="table-of-contents-title"
      >
        Содержание
      </h2>

      <ol className="table-of-contents__list">
        {sections.map((section) => (
          <li
            className="table-of-contents__item"
            key={section.id}
          >
            <a
              className="table-of-contents__link"
              href={`#${section.id}`}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default TableOfContents;