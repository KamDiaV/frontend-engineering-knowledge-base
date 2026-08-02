import "./styles/index.scss";

import { articles } from "./data/articles.js";
import { categories } from "./data/categories.js";

const categoriesList = document.querySelector("[data-categories-list]");
const articlesList = document.querySelector("[data-articles-list]");

const createCategoryCard = ({ title, description, topicsCount }) => `
  <article class="category-card">
    <div class="category-card__icon" aria-hidden="true">
      ${title.slice(0, 1)}
    </div>

    <h3 class="category-card__title">
      <a class="category-card__link" href="#">
        ${title}
      </a>
    </h3>

    <p class="category-card__description">
      ${description}
    </p>

    <p class="category-card__meta">
      ${topicsCount} topics
    </p>
  </article>
`;

const createArticleCard = ({
  category,
  title,
  description,
  readingTime,
}) => `
  <article class="article-card">
    <p class="article-card__category">
      ${category}
    </p>

    <h3 class="article-card__title">
      <a class="article-card__link" href="#">
        ${title}
      </a>
    </h3>

    <p class="article-card__description">
      ${description}
    </p>

    <p class="article-card__meta">
      ${readingTime}
    </p>
  </article>
`;

if (categoriesList) {
  categoriesList.innerHTML = categories.map(createCategoryCard).join("");
}

if (articlesList) {
  articlesList.innerHTML = articles.map(createArticleCard).join("");
}