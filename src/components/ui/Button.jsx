import { Link } from 'react-router-dom'
import './Button.css'

// Use `to` for pages of this site and `href` for other sites.
export default function Button({ to, href, variant = 'amber', className = '', children, ...rest }) {
  const classes = `button button--${variant} ${className}`
  if (to) return <Link className={classes} to={to} {...rest}>{children}</Link>
  return <a className={classes} href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>
}
