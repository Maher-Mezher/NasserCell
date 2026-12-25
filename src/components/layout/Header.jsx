import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import useOverDark from '../../hooks/useOverDark.js'
import useOverNavy from '../../hooks/useOverNavy.js'
import { localPath, pageOf } from '../../i18n/paths.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import SignalMark from '../ui/SignalMark.jsx'
import Menu from './Menu.jsx'
import { openMenu } from './menuMotion.js'
import './Header.css'

export default function Header({ page, onLogo }) {
  const { t, lang, path } = useLanguage()
  const { pathname, search, hash } = useLocation()
  const other = lang === 'en' ? 'ar' : 'en'
  const header = useRef(null)
  const menu = useRef(null)
  const menuButton = useRef(null)
  const overNavy = useOverNavy(header, page)
  const buttonOverDark = useOverDark(menuButton, page)
  return (
    <header ref={header} className={`header on-navy ${overNavy ? '' : 'header--over-light'}`}>
      <Link className="header__logo" to={path('/')} dir="ltr" onClick={onLogo}>
        <SignalMark />
        <span>Nasser Cell</span>
      </Link>
      <div className="header__actions">
        <nav className="header__nav">
          <ul>
            {navigation.map(({ to, name }) => (
              <li key={to}><Link to={path(to)} aria-current={path(to) === pathname + hash ? 'page' : undefined}>{t.nav[name]}</Link></li>
            ))}
          </ul>
        </nav>
        <Link className="header__language" to={localPath(pageOf(pathname), other) + search + hash} replace state={{ keepScroll: true }} lang={other} hrefLang={other}>{t.switchLabel}</Link>
        <button ref={menuButton} className={`header__menu ${buttonOverDark ? 'header__menu--white' : ''}`} type="button" aria-label={t.nav.open} aria-haspopup="dialog" onClick={() => openMenu(menu.current)}>
          <span /><span />
        </button>
      </div>
      <Menu ref={menu} />
    </header>
  )
}
