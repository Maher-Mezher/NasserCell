import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard.jsx'
import WhatsAppButton from '../components/ui/WhatsAppButton.jsx'
import { categories, products } from '../data/products.js'
import usePageInfo from '../hooks/usePageInfo.js'
import { fill, useLanguage } from '../i18n/useLanguage.js'
import './Products.css'

export default function Products() {
  const { t } = useLanguage()
  const [params, setParams] = useSearchParams()
  usePageInfo('products')

  // An unknown category in the address shows everything.
  const requested = params.get('category')
  const active = categories.some((c) => c.id === requested) ? requested : null
  const visible = active ? products.filter((p) => p.category === active) : products
  // The message names the chosen category.
  const message = active ? fill(t.products.message, { name: t.categories.items[active] }) : undefined
  const filters = [null, ...categories.map((c) => c.id)]

  return (
    <div className="products section">
      <h1>{t.products.title}</h1>
      <p className="products__text">{t.products.text}</p>
      <WhatsAppButton message={message}>{t.products.ask}</WhatsAppButton>
      <div className="products__filters" role="group" aria-label={t.products.filter}>
        {filters.map((id) => (
          <button key={id ?? 'all'} type="button" aria-pressed={id === active} onClick={() => setParams(id ? { category: id } : {}, { replace: true, state: { keepScroll: true } })}>
            {id ? t.categories.items[id] : t.products.all}
          </button>
        ))}
      </div>
      <ul className="products__grid">
        {visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </ul>
    </div>
  )
}
