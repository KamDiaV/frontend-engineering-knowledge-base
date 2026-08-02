import { useParams } from "react-router-dom";

function ArticlePage() {
  const { slug } = useParams();

  return (
    <article className="article-page">
      <div className="container">
        <p className="section-label">HTML</p>

        <h1 className="article-page__title">
          Semantic HTML
        </h1>

        <p className="article-page__description">
          Learn what semantic HTML is, why it matters and how to use semantic
          elements correctly.
        </p>

        <p className="article-page__slug">
          Current slug: {slug}
        </p>
      </div>
    </article>
  );
}

export default ArticlePage;