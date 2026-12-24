import { shop, whatsappLink } from '../data/shop.js'
import { services } from '../data/services.js'
import { WhatsAppIcon } from '../components/ui/Icons.jsx'
import { fill, useLanguage } from '../i18n/useLanguage.js'
import './Services.css'

export default function Services() {
  const { t } = useLanguage()
  return (
    <section className="services section on-navy" id="services" aria-labelledby="services-title">
      <h2 id="services-title">{t.services.title}</h2>
      <p className="services__hint">{t.services.text}</p>
      <ul>
        {services.map((id) => {
          const [name, text] = t.services.items[id]
          return (
            <li key={id}>
              <h3>
                <a href={whatsappLink(fill(t.services.message, { name }), shop.serviceWhatsapp[id])} target="_blank" rel="noreferrer" aria-label={`${name}: ${t.services.ask}`}>{name}</a>
              </h3>
              <p>{text}</p>
              <span className="services__icon"><WhatsAppIcon /></span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
