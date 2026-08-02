import { Navigate, useParams } from "react-router-dom";

import { articles } from "../../data/articles.js";

function ArticlePage() {
  const { slug } = useParams();

  const article = articles.find(
    (currentArticle) => currentArticle.slug === slug,
  );

  if (!article) {
    return <Navigate to="/" replace />;
  }

  return (
    <article className="article-page">
      <div className="container">
        <p className="section-label">
          {article.category}
        </p>

        <h1 className="article-page__title">
          {article.title}
        </h1>

        <p className="article-page__description">
          {article.description}
        </p>

        <p className="article-page__meta">
          {article.readingTime}
        </p>
      </div>
    </article>
  );
}

export default ArticlePage;