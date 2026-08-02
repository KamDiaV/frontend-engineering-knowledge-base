function Button({
  children,
  href,
  className = "",
  variant = "",
}) {
  const buttonClasses = [
    "button",
    variant && `button--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={buttonClasses} href={href}>
      {children}
    </a>
  );
}

export default Button;