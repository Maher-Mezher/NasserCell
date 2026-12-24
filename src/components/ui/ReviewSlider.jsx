import { useLayoutEffect, useRef, useState } from 'react'
import { reviews } from '../../data/reviews.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import { ArrowIcon } from './Icons.jsx'
import Stars from './Stars.jsx'
import './ReviewSlider.css'

const STIFFNESS = 70 // higher is faster
const DRAG_START = 6 // Smaller moves count as a press, in pixels.

const count = reviews.length
// The reviews repeat so the row never runs out at the sides.
const cards = Array.from({ length: Math.max(2, Math.ceil(8 / count)) }, () => reviews).flat()

const mod = (n, m) => ((n % m) + m) % m
// The shortest way around a loop of `size` steps.
const shortest = (n, size) => mod(n + size / 2, size) - size / 2
const initials = (name) => name.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase()

export default function ReviewSlider() {
  const { t, dir } = useLanguage()
  const [active, setActive] = useState(0)
  const track = useRef(null)
  const slider = useRef(null)
  const place = useRef(0) // The card in the middle. Halfway between two cards is x.5.

  useLayoutEffect(() => {
    const el = track.current
    const items = [...el.children]
    const side = dir === 'rtl' ? -1 : 1
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let target = Math.round(place.current)
    let speed = 0
    let step = 1
    let frame, last, press

    const paint = () => {
      items.forEach((item, i) => {
        item.style.transform = `translateX(${shortest(i - place.current, items.length) * step * side}px)`
      })
      setActive(mod(Math.round(place.current), items.length))
    }
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      const distance = target - place.current
      speed += (distance * STIFFNESS - speed * 2 * Math.sqrt(STIFFNESS)) * dt
      place.current += speed * dt
      if (Math.abs(distance) < 0.001 && Math.abs(speed) < 0.01) {
        place.current = target
        speed = 0
        frame = undefined
      } else {
        frame = requestAnimationFrame(tick)
      }
      paint()
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = undefined
    }
    const glideTo = (next) => {
      target = next
      if (still.matches) {
        stop()
        place.current = target
        paint()
      } else if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    slider.current = {
      move: (by) => glideTo(target + by),
      show: (review) => glideTo(target + shortest(review - target, count)),
    }

    const onDown = (e) => {
      if (e.button !== 0) return
      press = { id: e.pointerId, x: e.clientX, from: 0, dragging: false, lastX: e.clientX, lastTime: e.timeStamp }
    }
    const onMove = (e) => {
      if (press?.id !== e.pointerId) return
      if (!press.dragging) {
        if (Math.abs(e.clientX - press.x) < DRAG_START) return
        stop()
        speed = 0
        Object.assign(press, { dragging: true, x: e.clientX, from: place.current })
        el.setPointerCapture(e.pointerId)
        el.classList.add('review-slider__track--dragging')
      }
      place.current = press.from - ((e.clientX - press.x) / step) * side
      const time = e.timeStamp - press.lastTime
      if (time > 0) speed = speed * 0.4 - (((e.clientX - press.lastX) / step) * side * 1000 / time) * 0.6
      Object.assign(press, { lastX: e.clientX, lastTime: e.timeStamp })
      paint()
    }
    const onUp = (e) => {
      if (press?.id !== e.pointerId) return
      const { dragging, lastTime } = press
      press = undefined
      if (dragging) {
        el.classList.remove('review-slider__track--dragging')
        if (e.timeStamp - lastTime > 80) speed = 0 // Held still before letting go.
        glideTo(Math.round(place.current + speed * 0.2))
      } else if (e.type === 'pointerup') {
        const index = items.indexOf(e.target.closest('li'))
        if (index >= 0) glideTo(target + Math.round(shortest(index - target, items.length)))
      }
    }

    const observer = new ResizeObserver(() => {
      step = items[0].offsetWidth + parseFloat(getComputedStyle(el).columnGap)
      paint()
    })
    observer.observe(el)
    observer.observe(items[0])
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    return () => {
      stop()
      place.current = target
      observer.disconnect()
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [dir])

  return (
    <div className="review-slider">
      <div className="review-slider__people">
        {reviews.map(({ name }, i) => (
          <button key={name} type="button" className="review-slider__person" aria-label={name} aria-current={i === active % count} onClick={() => slider.current.show(i)}>
            {initials(name)}
          </button>
        ))}
      </div>

      <ul className="review-slider__track" ref={track}>
        {cards.map((r, i) => (
          <li key={i} className={i === active ? 'review-card review-card--active' : 'review-card'} aria-hidden={i >= count || undefined}>
            <Stars value={r.stars} label={t.reviews.stars.replace('{n}', r.stars)} />
            <blockquote lang={r.lang} dir="auto">{r.text}</blockquote>
            <p className="review-card__author">
              <span className="review-card__initials" aria-hidden="true">{initials(r.name)}</span>
              <bdi>{r.name}</bdi>
            </p>
          </li>
        ))}
      </ul>

      <div className="review-slider__arrows">
        <button type="button" className="review-slider__previous" aria-label={t.categories.previous} onClick={() => slider.current.move(-1)}><ArrowIcon /></button>
        <button type="button" aria-label={t.categories.next} onClick={() => slider.current.move(1)}><ArrowIcon /></button>
      </div>
    </div>
  )
}
