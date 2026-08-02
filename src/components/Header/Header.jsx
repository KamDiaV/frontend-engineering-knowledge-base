import Button from "../Button/Button.jsx";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher.jsx";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <a
            className="header__logo"
            href="/"
            aria-label="Frontend Knowledge Base home"
          >
            Frontend KB
          </a>

          <nav className="header__nav" aria-label="Main navigation">
            <ul className="header__list">
              <li className="header__item">
                <a
                  className="header__link header__link--active"
                  href="/"
                >
                  Home
                </a>
              </li>

              <li className="header__item">
                <a className="header__link" href="#categories">
                  Categories
                </a>
              </li>

              <li className="header__item">
                <a className="header__link" href="#articles">
                  Articles
                </a>
              </li>

              <li className="header__item">
                <a className="header__link" href="#about">
                  About
                </a>
              </li>
            </ul>
          </nav>
          <LanguageSwitcher />
          <Button href="#articles" variant="small">
            Explore
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;