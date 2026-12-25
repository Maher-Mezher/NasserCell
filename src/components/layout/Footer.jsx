import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import { shop } from '../../data/shop.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import './Footer.css'

export default function Footer() {
  const { t, path } = useLanguage()
  return (
    <footer className="footer on-navy">
      <div className="footer__content">
        <div className="footer__links">
          <ul>
            {navigation.map(({ to, name }) => <li key={to}><Link to={path(to)}>{t.nav[name]}</Link></li>)}
          </ul>
          <ul>
            {shop.social.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></li>)}
          </ul>
          <div className="footer__place">
            <Link to={path('/privacy')}>{t.privacy.title}</Link>
            <p>{t.visit.address}</p>
          </div>
        </div>
        <p className="footer__name" dir="ltr">Nasser Cell</p>
      </div>
    </footer>
  )
}
