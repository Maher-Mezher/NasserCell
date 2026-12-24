import Button from '../components/ui/Button.jsx'
import SignalMark from '../components/ui/SignalMark.jsx'
import { shop } from '../data/shop.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './Channel.css'

function Arc({ side }) {
  return (
    <svg className={`channel__arc channel__arc--${side}`} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
      <path d={side === 'top' ? 'M0 10Q50 -10 100 10Z' : 'M0 0Q50 20 100 0Z'} fill="currentColor" />
    </svg>
  )
}

export default function Channel() {
  const { t } = useLanguage()
  return (
    <section className="channel">
      <Arc side="top" />
      <div className="channel__content">
        <div className="channel__backdrop"><SignalMark plain className="channel__mark" /></div>
        <h2>{t.channel.title}</h2>
        <Button href={shop.channel} variant="white">{t.channel.cta}</Button>
      </div>
      <Arc side="bottom" />
    </section>
  )
}
