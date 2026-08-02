import { Navigate, useParams } from "react-router-dom";

import Callout from "../../components/Callout/Callout.jsx";
import CodeBlock from "../../components/CodeBlock/CodeBlock.jsx";
import InterviewQuestion from "../../components/InterviewQuestion/InterviewQuestion.jsx";
import TableOfContents from "../../components/TableOfContents/TableOfContents.jsx";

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

        {article.sections?.length ? (
          <div className="article-page__layout">
            <TableOfContents sections={article.sections} />

            <div className="article-page__content">
              {article.sections.map((section) => (
                <section
                  className="article-section"
                  id={section.id}
                  key={section.id}
                >
                  <h2 className="article-section__title">
                    {section.title}
                  </h2>

                  {section.paragraphs?.map((paragraph, index) => (
                    <p
                      className="article-section__paragraph"
                      key={`${section.id}-paragraph-${index}`}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.list?.length > 0 && (
                    <ul className="article-section__list">
                      {section.list.map((item, index) => (
                        <li
                          className="article-section__list-item"
                          key={`${section.id}-list-item-${index}`}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.code && (
                    <CodeBlock>
                      {section.code}
                    </CodeBlock>
                  )}

                  {section.note && (
                    <Callout title={section.note.title}>
                      {section.note.text}
                    </Callout>
                  )}

                  {section.interview && (
                    <InterviewQuestion
                      question={section.interview.question}
                      answer={section.interview.answer}
                    />
                  )}
                </section>
              ))}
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