import Button from '../components/ui/Button.jsx'
import usePageInfo from '../hooks/usePageInfo.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './NotFound.css'

export default function NotFound() {
  const { t } = useLanguage()
  usePageInfo('notFound')
  return (
    <div className="not-found section">
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Button to="/" variant="navy">{t.notFound.cta}</Button>
    </div>
  )
}
