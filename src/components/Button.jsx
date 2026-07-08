import { motion } from "framer-motion";

/**
 * variant: "primary" | "ghost" | "text"
 * Renders as <a> when `href` is passed, otherwise a <button>.
 */
export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon: Icon,
  type = "button",
  download,
  target,
  rel,
  ariaLabel,
  disabled = false,
}) {
  const className = `btn btn-${variant}`;
  const content = (
    <>
      {children}
      {Icon && <Icon aria-hidden="true" size={16} />}
    </>
  );

  const shared = {
    whileHover: { y: -2 },
    whileTap: { y: 0, scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 20 },
    className,
  };

  return href ? (
    <motion.a
      href={href}
      download={download}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      {...shared}
    >
      {content}
    </motion.a>
  ) : (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      style={disabled ? { opacity: 0.6, cursor: "not-allowed" } : undefined}
      {...shared}
    >
      {content}
    </motion.button>
  );
}
