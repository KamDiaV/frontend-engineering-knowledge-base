import { Link } from "react-router-dom";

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

  const isInternalLink = href?.startsWith("/");

  if (isInternalLink) {
    return (
      <Link className={buttonClasses} to={href}>
        {children}
      </Link>
    );
  }

  return (
    <a className={buttonClasses} href={href}>
      {children}
    </a>
  );
}

export default Button;