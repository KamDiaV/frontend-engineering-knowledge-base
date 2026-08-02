function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              className="footer__logo"
              href="/"
              aria-label="Frontend Knowledge Base home"
            >
              Frontend KB
            </a>

            <p className="footer__description">
              A structured knowledge base for modern frontend
              engineering.
            </p>
          </div>

          <nav
            className="footer__nav"
            aria-label="Footer navigation"
          >
            <div className="footer__column">
              <h2 className="footer__heading">
                Explore
              </h2>

              <ul className="footer__list">
                <li>
                  <a className="footer__link" href="#categories">
                    Categories
                  </a>
                </li>
                <li>
                  <a className="footer__link" href="#articles">
                    Articles
                  </a>
                </li>
                <li>
                  <a className="footer__link" href="#about">
                    About
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__column">
              <h2 className="footer__heading">
                Topics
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
            © 2026 Frontend Engineering Knowledge Base
          </p>

          <a
            className="footer__github-link"
            href="#"
            aria-label="Open GitHub repository"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;