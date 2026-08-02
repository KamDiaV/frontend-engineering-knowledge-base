import { Link, NavLink } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext.jsx";

import Button from "../Button/Button.jsx";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher.jsx";

function Header() {
  const { t } = useLanguage();

  const getNavLinkClassName = ({ isActive }) => {
    return [
      "header__link",
      isActive && "header__link--active",
    ]
      .filter(Boolean)
      .join(" ");
  };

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
                <NavLink
                  className={getNavLinkClassName}
                  to="/"
                  end
                >
                  {t.header.home}
                </NavLink>
              </li>

              <li className="header__item">
                <a
                  className="header__link"
                  href="/#categories"
                >
                  {t.header.categories}
                </a>
              </li>

              <li className="header__item">
                <NavLink
                  className={getNavLinkClassName}
                  to="/articles"
                >
                  {t.header.articles}
                </NavLink>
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

          <Button href="/articles" variant="small">
            {t.header.explore}
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;