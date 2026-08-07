import { Link } from "react-router-dom";

import ArticleCard from "../../components/ArticleCard/ArticleCard.jsx";
import Button from "../../components/Button/Button.jsx";
import CategoryCard from "../../components/CategoryCard/CategoryCard.jsx";

import { useLanguage } from "../../context/LanguageContext.jsx";

import { articlesByLanguage } from "../../data/articles.js";
import { categories } from "../../data/categories.js";

function HomePage() {
  const { language, t } = useLanguage();

  const articles = articlesByLanguage[language];

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <p className="hero__eyebrow">
              {t.hero.eyebrow}
            </p>

            <h1 className="hero__title">
              {t.hero.title}
            </h1>

            <p className="hero__description">
              {t.hero.description}
            </p>

            <div className="hero__actions">
              <Button href="/articles">
                {t.hero.primaryAction}
              </Button>

              <a
                className="hero__secondary-link"
                href="#articles"
              >
                {t.hero.secondaryAction}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="categories"
        id="categories"
        aria-labelledby="categories-title"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-label">
                {t.categories.label}
              </p>

              <h2
                className="section-heading__title"
                id="categories-title"
              >
                {t.categories.title}
              </h2>
            </div>

            <p className="section-heading__description">
              {t.categories.description}
            </p>
          </div>

          <div className="categories__grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.title.en}
                topicsLabel={t.articles.topics}
                {...category}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="articles"
        id="articles"
        aria-labelledby="articles-title"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-label">
                {t.articles.label}
              </p>

              <h2
                className="section-heading__title"
                id="articles-title"
              >
                {t.articles.title}
              </h2>
            </div>

            <Link
              className="section-heading__link"
              to="/articles"
            >
              {t.articles.viewAll}
            </Link>
          </div>

          <div className="articles__grid">
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                {...article}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="about"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="container">
          <div className="about__inner">
            <div className="about__content">
              <p className="section-label">
                {t.about.label}
              </p>

              <h2
                className="about__title"
                id="about-title"
              >
                {t.about.title}
              </h2>

              <p className="about__description">
                {t.about.description}
              </p>

              <Button href="/articles">
                {t.about.action}
              </Button>
            </div>

            <ul className="about__list">
              <li className="about__item">
                <strong className="about__item-value">
                  9+
                </strong>

                <span className="about__item-label">
                  {t.about.categoriesCount}
                </span>
              </li>

              <li className="about__item">
                <strong className="about__item-value">
                  100+
                </strong>

                <span className="about__item-label">
                  {t.about.articlesCount}
                </span>
              </li>

              <li className="about__item">
                <strong className="about__item-value">
                  1
                </strong>

                <span className="about__item-label">
                  {t.about.knowledgeBaseCount}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;