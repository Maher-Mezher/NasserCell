import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../../data/products.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import './CategoryAccordion.css'

const GAP = 6
const CORNER = 18
const STIFFNESS = 90 // higher is faster
const MAX_BEND = 46

// Panel outline, from `start` to `end` along the row (or the stack), and `depth` across it.
// Its two sides bulge by `bendStart` and `bendEnd` pixels.
function outline(start, end, depth, bendStart, bendEnd, stacked) {
  const r = Math.min(CORNER, (end - start) / 2)
  const at = (along, across) => (stacked ? `${across} ${along}` : `${along} ${across}`)
  return `path("M${at(start + r, 0)}L${at(end - r, 0)}Q${at(end, 0)} ${at(end, r)}Q${at(end + bendEnd * 2, depth / 2)} ${at(end, depth - r)}Q${at(end, depth)} ${at(end - r, depth)}L${at(start + r, depth)}Q${at(start, depth)} ${at(start, depth - r)}Q${at(start + bendStart * 2, depth / 2)} ${at(start, r)}Q${at(start, 0)} ${at(start + r, 0)}Z")`
}

// Panels side by side open on hover. `stacked` panels, for phones and tablets,
// open one after another while the page scrolls, or when they are tapped.
export default function CategoryAccordion({ stacked = false }) {
  const { t, dir, path } = useLanguage()
  const [active, setActive] = useState(0)
  const root = useRef(null)
  const wake = useRef(() => {})
  const activeRef = useRef(active)
  const touched = useRef(false)

  // The lines between panels move like springs, and bend while they move.
  useLayoutEffect(() => {
    const el = root.current
    const panels = [...el.children]
    const count = panels.length
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const maxBend = stacked ? MAX_BEND / 2 : MAX_BEND
    let length, depth, openSize, frame, last
    let edges = []

    const target = (i) => {
      const closed = (length + GAP - openSize) / (count - 1)
      return i * closed + (i > activeRef.current ? openSize - closed : 0)
    }
    const paint = () => {
      panels.forEach((panel, i) => {
        let start = edges[i].x
        let end = edges[i + 1].x - GAP
        let bendStart = edges[i].bend
        let bendEnd = edges[i + 1].bend
        if (dir === 'rtl' && !stacked) [start, end, bendStart, bendEnd] = [length - end, length - start, -bendEnd, -bendStart]
        panel.style.clipPath = outline(start, end, depth, bendStart, bendEnd, stacked)
        panel.style.setProperty('--center', `${(start + end) / 2}px`)
        panel.style.setProperty('--before', `${start}px`)
        panel.style.setProperty('--after', `${length - end}px`)
      })
    }
    const settle = () => {
      edges = Array.from({ length: count + 1 }, (_, i) => ({ x: target(i), v: 0, bend: 0 }))
      paint()
    }
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      let moving = false
      edges.forEach((edge, i) => {
        if (i === 0 || i === count) return // The outer sides stay put.
        const distance = target(i) - edge.x
        edge.v += (distance * STIFFNESS - edge.v * 2 * Math.sqrt(STIFFNESS)) * dt
        edge.x += edge.v * dt
        // The middle of the line drags behind its ends.
        edge.bend = Math.max(-maxBend, Math.min(maxBend, -edge.v * 0.035))
        if (Math.abs(distance) > 0.3 || Math.abs(edge.v) > 3) moving = true
      })
      if (moving) {
        paint()
        frame = requestAnimationFrame(tick)
      } else {
        frame = undefined
        settle()
      }
    }
    wake.current = () => {
      if (still.matches) return settle()
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const observer = new ResizeObserver(() => {
      length = stacked ? el.clientHeight : el.clientWidth
      depth = stacked ? el.clientWidth : el.clientHeight
      openSize = stacked ? length * 0.52 : Math.min(depth * 0.86, length * 0.46)
      el.style.setProperty('--open', `${openSize}px`)
      settle()
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [dir, stacked])

  useEffect(() => {
    activeRef.current = active
    wake.current()
  }, [active])

  // Scrolling opens the first panel when the stack comes in, and the last one before it leaves.
  useEffect(() => {
    if (!stacked || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let current
    const onScroll = () => {
      const { top, height } = root.current.getBoundingClientRect()
      const screen = window.innerHeight
      const progress = (screen * 0.6 - top) / (height + screen * 0.2)
      const next = Math.max(0, Math.min(categories.length - 1, Math.floor(progress * categories.length)))
      // A tapped panel stays open until the scroll reaches another one.
      if (next !== current) setActive(next)
      current = next
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [stacked])

  return (
    <ul className={stacked ? 'accordion accordion--stacked' : 'accordion'} ref={root}>
      {categories.map(({ id, image }, i) => (
        <li key={id} className={i === active ? 'accordion__panel accordion__panel--open' : 'accordion__panel'}>
          <Link
            to={path(`/products?category=${id}`)}
            onPointerEnter={(e) => !stacked && e.pointerType === 'mouse' && setActive(i)}
            onPointerDown={(e) => { touched.current = (stacked || e.pointerType !== 'mouse') && i !== active }}
            onFocus={() => !touched.current && setActive(i)}
            onClick={(e) => {
              // On touch screens, and in the stack, the first tap opens the panel, the second follows the link.
              if (!touched.current) return
              touched.current = false
              e.preventDefault()
              setActive(i)
            }}
          >
            <img src={image} alt="" width="960" height="1200" draggable="false" />
            <span className="accordion__name">{t.categories.items[id]}</span>
            <span className="accordion__side-name" aria-hidden="true">{t.categories.items[id]}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
