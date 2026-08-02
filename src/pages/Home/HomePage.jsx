function HomePage() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__inner">
          <p className="hero__eyebrow">Frontend Engineering</p>

          <h1 className="hero__title">
            Learn frontend development through structured knowledge
          </h1>

          <p className="hero__description">
            A growing collection of notes, concepts, examples and best
            practices for modern frontend engineering.
          </p>

          <div className="hero__actions">
            <a className="button" href="#categories">
              Explore topics
            </a>

            <a className="hero__secondary-link" href="#articles">
              View latest articles
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;