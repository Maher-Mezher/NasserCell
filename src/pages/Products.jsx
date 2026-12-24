import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard.jsx'
import { categories, products } from '../data/products.js'
import usePageTitle from '../hooks/usePageTitle.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './Products.css'

export default function Products() {
  const { t } = useLanguage()
  const [params, setParams] = useSearchParams()
  usePageTitle(t.meta.products)

  // An unknown category in the address shows everything.
  const requested = params.get('category')
  const active = categories.some((c) => c.id === requested) ? requested : null
  const visible = active ? products.filter((p) => p.category === active) : products
  const filters = [null, ...categories.map((c) => c.id)]

  return (
    <div className="products section">
      <h1>{t.products.title}</h1>
      <p className="products__text">{t.products.text}</p>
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
