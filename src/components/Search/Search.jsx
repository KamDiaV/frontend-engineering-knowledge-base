function Search() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label
        className="visually-hidden"
        htmlFor="knowledge-search-input"
      >
        Search the knowledge base
      </label>

      <input
        className="search__input"
        id="knowledge-search-input"
        name="search"
        type="search"
        placeholder="Search HTML, CSS, JavaScript..."
      />

      <button className="search__button" type="submit">
        Search
      </button>
    </form>
  );
}

export default Search;