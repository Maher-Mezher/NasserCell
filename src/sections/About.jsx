import { useLanguage } from '../i18n/useLanguage.js'
import './About.css'

// The words fill in one by one while the section stays on screen.
export default function About() {
  const { t } = useLanguage()
  const words = t.about.text.split(' ')
  return (
    <section className="about">
      <div className="about__screen">
        <p className="about__text">
          {words.map((word, i) => <span key={i} style={{ '--at': i / words.length }}>{word} </span>)}
        </p>
      </div>
    </section>
  )
}
