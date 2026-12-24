import usePageTitle from '../hooks/usePageTitle.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './Privacy.css'

export default function Privacy() {
  const { t } = useLanguage()
  usePageTitle(t.meta.privacy)
  return (
    <div className="privacy section">
      <h1>{t.privacy.title}</h1>
      <p className="privacy__intro">{t.privacy.intro}</p>
      {t.privacy.parts.map(([title, ...paragraphs]) => (
        <section key={title}>
          <h2>{title}</h2>
          <div>{paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
        </section>
      ))}
      <p className="privacy__updated">{t.privacy.updated}</p>
    </div>
  )
}
