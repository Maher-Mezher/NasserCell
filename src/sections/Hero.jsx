import SignalMark from '../components/ui/SignalMark.jsx'
import WhatsAppButton from '../components/ui/WhatsAppButton.jsx'
import { shop } from '../data/shop.js'
import { fill, useLanguage } from '../i18n/useLanguage.js'
import './Hero.css'

export default function Hero() {
  const { t } = useLanguage()
  const [first, second] = t.hero.lines
  // Repairs have their own WhatsApp number.
  const repairsMessage = fill(t.services.message, { name: t.services.items.repairs[0] })
  return (
    <section className="hero on-navy">
      <div className="hero__headline">
        <h1><span>{first} </span><span>{second}</span></h1>
        <SignalMark draw className="hero__mark" />
      </div>
      <div className="hero__info">
        <p className="hero__text">{t.hero.text}</p>
        <div className="hero__buttons">
          <WhatsAppButton />
          <WhatsAppButton variant="white" number={shop.serviceWhatsapp.repairs} message={repairsMessage}>{t.hero.repairs}</WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
