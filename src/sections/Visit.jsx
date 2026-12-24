import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Button from '../components/ui/Button.jsx'
import { PinIcon } from '../components/ui/Icons.jsx'
import WhatsAppButton from '../components/ui/WhatsAppButton.jsx'
import { shop } from '../data/shop.js'
import { useLanguage } from '../i18n/useLanguage.js'
import './Visit.css'

// The map is a large file, so it only loads when visitors get close to it.
const ShopMap = lazy(() => import('../components/ui/ShopMap.jsx').catch(() => ({ default: MapFailed })))

function MapFailed({ onFail }) {
  useEffect(onFail, [onFail])
  return null
}

export default function Visit() {
  const { t, lang } = useLanguage()
  const [near, setNear] = useState(false)
  const [failed, setFailed] = useState(false)
  const frame = useRef(null)
  const map = useRef(null)
  const onFail = useCallback(() => setFailed(true), [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: '800px' })
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [])

  // On phones the map is above the card, so bring it into view first.
  const showOnMap = () => {
    frame.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    map.current?.replay()
  }

  return (
    <section className="visit section" id="visit" aria-labelledby="visit-title">
      <div className="visit__details">
        <h2 id="visit-title">{t.visit.title}</h2>
        <div className="visit__card">
          <h3>
            <button type="button" aria-label={`Nasser Cell, ${t.visit.showOnMap}`} onClick={showOnMap}><bdi>Nasser Cell</bdi></button>
          </h3>
          <p><PinIcon />{t.visit.address}</p>
          <Button href={shop.directionsLink} variant="navy">{t.directions}</Button>
        </div>

        <div className="visit__contact">
          <h3>{t.visit.contact}</h3>
          <ul className="visit__phones">
            {shop.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} dir="ltr">{p.label}</a></li>)}
          </ul>
          <WhatsAppButton />
        </div>
      </div>
      <div className="visit__map" ref={frame}>
        {failed && <iframe src={`${shop.mapEmbed}&hl=${lang}`} title={t.visit.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
        {near && !failed && <Suspense fallback={null}><ShopMap ref={map} onFail={onFail} /></Suspense>}
      </div>
    </section>
  )
}
