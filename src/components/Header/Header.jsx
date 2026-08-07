import { Link } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext.jsx";

import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher.jsx";

function Header() {
  const { t } = useLanguage();

  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <Link
            className="header__logo"
            to="/"
            aria-label="Frontend Knowledge Base"
          >
            Frontend KB
          </Link>

          <nav
            className="header__nav"
            aria-label={t.header.navigationLabel}
          >
            <ul className="header__list">
              <li className="header__item">
                <a
                  className="header__link"
                  href="/#categories"
                >
                  {t.header.categories}
                </a>
              </li>

              <li className="header__item">
                <a
                  className="header__link"
                  href="/#about"
                >
                  {t.header.about}
                </a>
              </li>
            </ul>
          </nav>

          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}

export default Header;