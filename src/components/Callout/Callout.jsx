function Callout({ title, children }) {
  return (
    <aside className="callout">
      <h3 className="callout__title">
        {title}
      </h3>

      <p className="callout__text">
        {children}
      </p>
    </aside>
  );
}

export default Callout;