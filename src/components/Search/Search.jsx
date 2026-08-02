import { useLanguage } from "../../context/LanguageContext.jsx";

function Search() {
  const { t } = useLanguage();

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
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
        placeholder={t.search.placeholder}
      />

      <button className="search__button" type="submit">
        {t.search.button}
      </button>
    </form>
  );
}

export default Search;