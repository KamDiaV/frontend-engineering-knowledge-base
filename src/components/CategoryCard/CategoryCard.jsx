function CategoryCard({
  title,
  description,
  topicsCount,
}) {
  return (
    <article className="category-card">
      <div className="category-card__icon" aria-hidden="true">
        {title.slice(0, 1)}
      </div>

      <h3 className="category-card__title">
        <a className="category-card__link" href="#">
          {title}
        </a>
      </h3>

      <p className="category-card__description">
        {description}
      </p>

      <p className="category-card__meta">
        {topicsCount} topics
      </p>
    </article>
  );
}

export default CategoryCard;