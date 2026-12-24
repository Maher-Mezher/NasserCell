import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import useOverDark from '../../hooks/useOverDark.js'
import useOverNavy from '../../hooks/useOverNavy.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import SignalMark from '../ui/SignalMark.jsx'
import Menu from './Menu.jsx'
import { openMenu } from './menuMotion.js'
import './Header.css'

export default function Header({ page, onLogo }) {
  const { t, lang, toggle } = useLanguage()
  const { pathname, hash } = useLocation()
  const header = useRef(null)
  const menu = useRef(null)
  const menuButton = useRef(null)
  const overNavy = useOverNavy(header, page)
  const buttonOverDark = useOverDark(menuButton, page)
  return (
    <header ref={header} className={`header on-navy ${overNavy ? '' : 'header--over-light'}`}>
      <Link className="header__logo" to="/" dir="ltr" onClick={onLogo}>
        <SignalMark />
        <span>Nasser Cell</span>
      </Link>
      <div className="header__actions">
        <nav className="header__nav">
          <ul>
            {navigation.map(({ to, name }) => (
              <li key={to}><Link to={to} aria-current={to === pathname + hash ? 'page' : undefined}>{t.nav[name]}</Link></li>
            ))}
          </ul>
        </nav>
        <button className="header__language" type="button" lang={lang === 'en' ? 'ar' : 'en'} onClick={toggle}>{t.switchLabel}</button>
        <button ref={menuButton} className={`header__menu ${buttonOverDark ? 'header__menu--white' : ''}`} type="button" aria-label={t.nav.open} aria-haspopup="dialog" onClick={() => openMenu(menu.current)}>
          <span /><span />
        </button>
      </div>
      <Menu ref={menu} />
    </header>
  )
}
