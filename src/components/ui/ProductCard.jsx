import { useLanguage } from '../../i18n/useLanguage.js'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { t, lang } = useLanguage()
  const name = product.name[lang]
  return (
    <li className="product-card">
      <img src={product.image} alt="" width="960" height="1200" loading="lazy" />
      <h2><bdi>{name}</bdi></h2>
      <p>{t.categories.items[product.category]}</p>
    </li>
  )
}
