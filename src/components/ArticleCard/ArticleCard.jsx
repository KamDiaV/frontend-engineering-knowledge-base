import { Link } from "react-router-dom";

function ArticleCard({
  slug,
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
        <Link
          className="article-card__link"
          to={`/articles/${slug}`}
        >
          {title}
        </Link>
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