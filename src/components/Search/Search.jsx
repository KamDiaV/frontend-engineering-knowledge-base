import { useLanguage } from "../../context/LanguageContext.jsx";

function Search({
  value,
  onChange,
  resultsCount,
}) {
  const { t } = useLanguage();

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const handleChange = (event) => {
    onChange(event.target.value);
  };

  return (
    <form
      className="search"
      role="search"
      onSubmit={handleSubmit}
    >
      <label
        className="visually-hidden"
        htmlFor="knowledge-search-input"
      >
        {t.search.inputLabel}
      </label>

      <input
        className="search__input"
        id="knowledge-search-input"
        name="search"
        type="search"
        value={value}
        placeholder={t.search.placeholder}
        autoComplete="off"
        onChange={handleChange}
      />

      <button className="search__button" type="submit">
        {t.search.button}
      </button>

      <p
        className="search__status visually-hidden"
        aria-live="polite"
      >
        {t.search.resultsFound}: {resultsCount}
      </p>
    </form>
  );
}

export default Search;