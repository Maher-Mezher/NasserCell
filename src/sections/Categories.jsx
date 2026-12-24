import Button from '../components/ui/Button.jsx'
import CategoryAccordion from '../components/ui/CategoryAccordion.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './Categories.css'

export default function Categories() {
  const { t } = useLanguage()
  const wide = useMediaQuery('(min-width: 64rem)')
  return (
    <section className="categories section" aria-labelledby="categories-title">
      <h2 id="categories-title">{t.categories.title}</h2>
      <CategoryAccordion stacked={!wide} />
      <Button to="/products" variant="navy">{t.categories.all}</Button>
    </section>
  )
}
