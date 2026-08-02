import { useLanguage } from "../../context/LanguageContext.jsx";

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="language-switcher"
      aria-label="Language switcher"
    >
      <button
        className={`language-switcher__button ${
          language === "ru"
            ? "language-switcher__button--active"
            : ""
        }`}
        type="button"
        onClick={() => setLanguage("ru")}
        aria-pressed={language === "ru"}
      >
        RU
      </button>

      <span aria-hidden="true">/</span>

      <button
        className={`language-switcher__button ${
          language === "en"
            ? "language-switcher__button--active"
            : ""
        }`}
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
      >
        EN
      </button>
    </div>
  );
}

export default LanguageSwitcher;