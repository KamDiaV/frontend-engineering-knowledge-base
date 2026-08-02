function ArticleCard({
  category,
  title,
  description,
  readingTime,
}) {
  return (
    <article className="article-card">
      <p className="article-card__category">
        {category}
      </p>

      <h3 className="article-card__title">
        <a className="article-card__link" href="#">
          {title}
        </a>
      </h3>

      <p className="article-card__description">
        {description}
      </p>

      <p className="article-card__meta">
        {readingTime}
      </p>
    </article>
  );
}

export default ArticleCard;