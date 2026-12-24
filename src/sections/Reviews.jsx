import Button from '../components/ui/Button.jsx'
import ReviewSlider from '../components/ui/ReviewSlider.jsx'
import { googleReviewsLink } from '../data/reviews.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './Reviews.css'

export default function Reviews() {
  const { t } = useLanguage()

  return (
    <section className="reviews section" aria-labelledby="reviews-title">
      <h2 id="reviews-title">{t.reviews.title}</h2>
      <ReviewSlider />
      <Button href={googleReviewsLink} variant="navy">{t.reviews.all}</Button>
    </section>
  )
}
