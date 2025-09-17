import { Link } from "react-router-dom"

function Button({ variant = 'primary', className = '', children, to, ...props }) {
  const base = 'inline-flex items-center justify-center px-6 py-3 transition transform active:scale-[0.98] rounded-full border'
  const variants = {
    primary: 'bg-[var(--primary)] text-[var(--text-contrast)] border-transparent hover:bg-[var(--secondary)] hover:text-[var(--text)] hover:border-[var(--text)]',
    secondary: 'bg-[var(--secondary)] text-[var(--text)] border-[var(--text)] hover:bg-[var(--primary)] hover:text-[var(--text-contrast)] hover:border-[var(--text-contrast)]'
  }
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>{children}</Link>
    )
  }
  return <button className={classes} {...props}>{children}</button>
}

export default Button
