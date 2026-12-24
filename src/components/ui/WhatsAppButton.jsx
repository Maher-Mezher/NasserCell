import { whatsappLink } from '../../data/shop.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import Button from './Button.jsx'
import { WhatsAppIcon } from './Icons.jsx'

export default function WhatsAppButton({ message, number, children, ...rest }) {
  const { t } = useLanguage()
  return (
    <Button href={whatsappLink(message ?? t.helloMessage, number)} {...rest}>
      <WhatsAppIcon />
      <span>{children ?? t.whatsapp}</span>
    </Button>
  )
}
