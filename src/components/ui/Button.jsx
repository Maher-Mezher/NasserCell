import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/useLanguage.js'
import './Button.css'

// Use `to` for pages of this site and `href` for other sites.
export default function Button({ to, href, variant = 'amber', className = '', children, ...rest }) {
  const { path } = useLanguage()
  const classes = `button button--${variant} ${className}`
  if (to) return <Link className={classes} to={path(to)} {...rest}>{children}</Link>
  return <a className={classes} href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>
}
