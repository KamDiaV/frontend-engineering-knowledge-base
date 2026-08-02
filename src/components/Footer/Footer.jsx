import { Link } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext.jsx";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link
              className="footer__logo"
              to="/"
              aria-label="Frontend Knowledge Base"
            >
              Frontend KB
            </Link>

            <p className="footer__description">
              {t.footer.description}
            </p>
          </div>

          <nav
            className="footer__nav"
            aria-label={t.header.navigationLabel}
          >
            <div className="footer__column">
              <h2 className="footer__heading">
                {t.footer.exploreHeading}
              </h2>

              <ul className="footer__list">
                <li>
                  <a
                    className="footer__link"
                    href="/#categories"
                  >
                    {t.footer.categories}
                  </a>
                </li>

                <li>
                  <a
                    className="footer__link"
                    href="/#articles"
                  >
                    {t.footer.articles}
                  </a>
                </li>

                <li>
                  <a
                    className="footer__link"
                    href="/#about"
                  >
                    {t.footer.about}
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__column">
              <h2 className="footer__heading">
                {t.footer.topicsHeading}
              </h2>

              <ul className="footer__list">
                <li>
                  <a className="footer__link" href="#">
                    HTML
                  </a>
                </li>

                <li>
                  <a className="footer__link" href="#">
                    CSS
                  </a>
                </li>

                <li>
                  <a className="footer__link" href="#">
                    JavaScript
                  </a>
                </li>

                <li>
                  <a className="footer__link" href="#">
                    React
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            {t.footer.copyright}
          </p>

          <a
            className="footer__github-link"
            href="#"
            aria-label={t.footer.githubLabel}
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;