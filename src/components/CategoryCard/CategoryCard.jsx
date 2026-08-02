import { useLanguage } from "../../context/LanguageContext.jsx";

function CategoryCard({
  title,
  description,
  topicsCount,
  topicsLabel,
}) {
  const { language } = useLanguage();

  const localizedTitle = title[language];
  const localizedDescription = description[language];

  return (
    <article className="category-card">
      <div className="category-card__icon" aria-hidden="true">
        {localizedTitle.slice(0, 1)}
      </div>

      <h3 className="category-card__title">
        <a className="category-card__link" href="#">
          {localizedTitle}
        </a>
      </h3>

      <p className="category-card__description">
        {localizedDescription}
      </p>

      <p className="category-card__meta">
        {topicsCount} {topicsLabel}
      </p>
    </article>
  );
}

export default CategoryCard;