import TouchLogo from '../components/ui/TouchLogo.jsx'
import { useLanguage } from '../i18n/useLanguage.js'
import './Carriers.css'

export default function Carriers() {
  const { t } = useLanguage()
  return (
    <section className="carriers" aria-labelledby="carriers-title">
      <div className="carriers__intro">
        <h2 id="carriers-title">{t.carriers.title}</h2>
        <p>{t.carriers.text}</p>
      </div>
      <div className="carriers__panels">
        <h3 className="carriers__panel carriers__panel--alfa on-navy">
          <img src="/images/carriers/alfa.svg" alt={t.carriers.alfa} width="388" height="296" />
        </h3>
        <h3 className="carriers__panel carriers__panel--touch on-navy">
          <TouchLogo label={t.carriers.touch} />
        </h3>
        <h3 className="carriers__panel carriers__panel--whish on-navy">
          <img src="/images/carriers/whish.svg" alt={t.carriers.whish} width="294" height="228" />
        </h3>
      </div>
    </section>
  )
}
