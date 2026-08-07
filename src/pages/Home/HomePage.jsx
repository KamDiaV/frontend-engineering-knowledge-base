import CategoryCard from "../../components/CategoryCard/CategoryCard.jsx";

import { useLanguage } from "../../context/LanguageContext.jsx";

import { categories } from "../../data/categories.js";

function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <section
        className="categories"
        id="categories"
        aria-label={t.categories.title}
      >
        <div className="container">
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