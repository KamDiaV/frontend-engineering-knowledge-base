import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import ArticleCard from "../../components/ArticleCard/ArticleCard.jsx";
import Search from "../../components/Search/Search.jsx";

import { useLanguage } from "../../context/LanguageContext.jsx";
import { articlesByLanguage } from "../../data/articles.js";

function ArticlesPage() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const articles = articlesByLanguage[language];

  const categoryFromUrl = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState(categoryFromUrl);

  useEffect(() => {
    setActiveCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  const categories = useMemo(() => {
    return [
      "all",
      ...new Set(
        articles.map((article) => article.category),
      ),
    ];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery
      .trim()
      .toLocaleLowerCase(language);

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "all" ||
        article.category === activeCategory;

      const searchableContent = [
        article.title,
        article.description,
        article.category,
        article.content,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase(language);

      const matchesSearch =
        !normalizedQuery ||
        searchableContent.includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [
    activeCategory,
    articles,
    language,
    searchQuery,
  ]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);

    if (category === "all") {
      setSearchParams({});
      return;
    }

    setSearchParams({
      category,
    });
  };

  return (
    <section
      className="articles-page"
      aria-labelledby="articles-page-title"
    >
      <div className="container">
        <header className="articles-page__header">
          <p className="section-label">
            {t.articlesPage.label}
          </p>

          <h1
            className="articles-page__title"
            id="articles-page-title"
          >
            {t.articlesPage.title}
          </h1>

          <p className="articles-page__description">
            {t.articlesPage.description}
          </p>
        </header>

        <div className="articles-page__search">
          <Search
            value={searchQuery}
            onChange={setSearchQuery}
            resultsCount={filteredArticles.length}
          />
        </div>

        <div
          className="articles-page__filters"
          aria-label={t.articlesPage.filtersLabel}
        >
          {categories.map((category) => {
            const isActive = category === activeCategory;

            return (
              <button
                className={`articles-page__filter ${
                  isActive
                    ? "articles-page__filter--active"
                    : ""
                }`}
                type="button"
                key={category}
                aria-pressed={isActive}
                onClick={() =>
                  handleCategoryChange(category)
                }
              >
                {category === "all"
                  ? t.articlesPage.allCategories
                  : category}
              </button>
            );
          })}
        </div>

        <div className="articles-page__summary">
          <p>
            {t.search.resultsFound}:{" "}
            <strong>{filteredArticles.length}</strong>
          </p>
        </div>

        {filteredArticles.length > 0 ? (
          <div className="articles-page__grid">
            {filteredArticles.map((article) => (
              <ArticleCard
                key={article.slug}
                {...article}
              />
            ))}
          </div>
        ) : (
          <p className="articles-page__empty">
            {t.articles.empty}
          </p>
        )}
      </div>
    </section>
  );
}

export default ArticlesPage;