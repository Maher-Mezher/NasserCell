import { useLanguage } from '../../i18n/useLanguage.js'
import './CookieNotice.css'

export default function CookieNotice({ onChoose }) {
  const { t } = useLanguage()
  return (
    <section className="cookie-notice on-navy" aria-labelledby="cookies-title">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path fill="var(--amber)" d="M24 4a20 20 0 1 0 20 20 7 7 0 0 1-8.5-6.5A7 7 0 0 1 28 9a7 7 0 0 1-4-5Z" />
        <g fill="var(--navy)"><circle cx="17" cy="18" r="2.8" /><circle cx="15" cy="30" r="2.3" /><circle cx="26" cy="26" r="2.8" /><circle cx="27" cy="36" r="2.3" /><circle cx="36" cy="30" r="2" /></g>
      </svg>
      <h2 id="cookies-title">{t.cookies.title}</h2>
      <p>{t.cookies.text}</p>
      <div className="cookie-notice__buttons">
        <button className="button button--amber" type="button" onClick={() => onChoose('accepted')}>{t.cookies.accept}</button>
        <button className="button button--white" type="button" onClick={() => onChoose('rejected')}>{t.cookies.reject}</button>
      </div>
    </section>
  )
}
