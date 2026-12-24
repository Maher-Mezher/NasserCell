import Button from '../components/ui/Button.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './NotFound.css'

export default function NotFound() {
  const { t } = useLanguage()
  usePageTitle(t.meta.notFound)
  return (
    <div className="not-found section">
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Button to="/" variant="navy">{t.notFound.cta}</Button>
    </div>
  )
}
