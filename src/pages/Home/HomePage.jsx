import ArticleCard from "../../components/ArticleCard/ArticleCard.jsx";
import Button from "../../components/Button/Button.jsx";
import CategoryCard from "../../components/CategoryCard/CategoryCard.jsx";
import Search from "../../components/Search/Search.jsx";

import { articles } from "../../data/articles.js";
import { categories } from "../../data/categories.js";

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <p className="hero__eyebrow">
              Frontend Engineering
            </p>

            <h1 className="hero__title">
              Learn frontend development through structured knowledge
            </h1>

            <p className="hero__description">
              A growing collection of notes, concepts, examples and best
              practices for modern frontend engineering.
            </p>

            <div className="hero__actions">
              <Button href="#categories">
                Explore topics
              </Button>

              <a
                className="hero__secondary-link"
                href="#articles"
              >
                View latest articles
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="knowledge-search"
        aria-labelledby="knowledge-search-title"
      >
        <div className="container">
          <div className="knowledge-search__inner">
            <div className="knowledge-search__content">
              <p className="section-label">Search</p>

              <h2
                className="knowledge-search__title"
                id="knowledge-search-title"
              >
                Find the concept you need
              </h2>

              <p className="knowledge-search__description">
                Search through notes, explanations and practical
                frontend examples.
              </p>
            </div>

            <Search />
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
              <p className="section-label">Topics</p>

              <h2
                className="section-heading__title"
                id="categories-title"
              >
                Explore by category
              </h2>
            </div>

            <p className="section-heading__description">
              Build your knowledge step by step, from web fundamentals
              to frontend architecture.
            </p>
          </div>

          <div className="categories__grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.title}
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
                Recently added
              </p>

              <h2
                className="section-heading__title"
                id="articles-title"
              >
                Latest articles
              </h2>
            </div>

            <a className="section-heading__link" href="#">
              View all articles
            </a>
          </div>

          <div className="articles__grid">
            {articles.map((article) => (
              <ArticleCard
                key={article.title}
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
                About the project
              </p>

              <h2
                className="about__title"
                id="about-title"
              >
                A practical knowledge base for frontend engineers
              </h2>

              <p className="about__description">
                This project collects frontend concepts, explanations
                and examples in one structured place. It is designed
                for learning, revision and interview preparation.
              </p>

              <Button href="#categories">
                Start exploring
              </Button>
            </div>

            <ul className="about__list">
              <li className="about__item">
                <strong className="about__item-value">
                  9+
                </strong>
                <span className="about__item-label">
                  Frontend categories
                </span>
              </li>

              <li className="about__item">
                <strong className="about__item-value">
                  100+
                </strong>
                <span className="about__item-label">
                  Planned articles
                </span>
              </li>

              <li className="about__item">
                <strong className="about__item-value">
                  1
                </strong>
                <span className="about__item-label">
                  Structured knowledge base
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