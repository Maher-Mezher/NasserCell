import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import { shop } from '../../data/shop.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import { closeMenu } from './menuMotion.js'
import './Menu.css'

export default function Menu({ ref }) {
  const { t, path } = useLanguage()
  const close = () => closeMenu(ref.current)
  // The Escape key and the phone's back button close it smoothly too.
  const onCancel = (event) => {
    event.preventDefault()
    close()
  }
  // Some browsers can close it straight away, so it must be ready to open again.
  const onClose = () => delete ref.current.dataset.shown
  return (
    <dialog className="menu" data-lenis-prevent ref={ref} aria-label={t.nav.menu} onCancel={onCancel} onClose={onClose}>
      <button className="menu__close" type="button" aria-label={t.nav.close} onClick={close}>
        <span /><span />
      </button>
      <nav>
        <ul className="menu__links">
          {navigation.map(({ to, name }) => <li key={to}><Link to={path(to)} onClick={close}>{t.nav[name]}</Link></li>)}
        </ul>
      </nav>
      <div className="menu__footer">
        <ul>
          {shop.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} dir="ltr">{p.label}</a></li>)}
        </ul>
      </div>
    </dialog>
  )
}
