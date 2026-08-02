import { Navigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { useLanguage } from "../../context/LanguageContext.jsx";
import { articlesByLanguage } from "../../data/articles.js";

function ArticlePage() {
  const { slug } = useParams();
  const { language, t } = useLanguage();

  const articles = articlesByLanguage[language];

  const article = articles.find(
    (currentArticle) => currentArticle.slug === slug,
  );

  if (!article) {
    return <Navigate to="/" replace />;
  }

  return (
    <article className="article-page">
      <div className="container">
        <header className="article-page__header">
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
            {t.article.readingTime}: {article.readingTime}
          </p>
        </header>

        {article.content ? (
          <div className="article-page__layout">
            <aside className="article-page__sidebar">
              <p className="article-page__sidebar-title">
                {t.article.contents}
              </p>

              <p className="article-page__sidebar-text">
                {article.title}
              </p>
            </aside>

            <div className="article-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {article.content}
              </ReactMarkdown>
            </div>
          </div>
        ) : (
          <p className="article-page__empty">
            {t.article.inDevelopment}
          </p>
        )}
      </div>
    </article>
  );
}

export default ArticlePage;