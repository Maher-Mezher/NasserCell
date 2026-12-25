import { useImperativeHandle, useRef, useState } from 'react'
import SignalMark from '../ui/SignalMark.jsx'
import { finish, reducedMotion, wait } from './animate.js'
import './Loader.css'

const LAYERS = [1, 0.5, 0.36, 0.26, 0.18, 0.12, 0.08, 0.05] // How visible each copy is.
const FAN = 1650 // Milliseconds for the copies to fan out and come back.

// The opening screen. It covers the page from the first paint.
// `play()` runs it once. With `cover`, it first slides over the current page,
// then calls `cover` so the page can change behind it.
export default function Loader({ ref }) {
  const root = useRef(null)
  const [startsHidden] = useState(() => typeof window !== 'undefined' && reducedMotion())

  useImperativeHandle(ref, () => ({
    async play({ cover } = {}) {
      const el = root.current
      const [rose, navy] = el.querySelectorAll('.loader__panel')
      const logo = el.querySelector('.loader__logo')
      const line = el.querySelector('.loader__line')
      const slide = (panel, from, to, delay) => {
        const timing = { duration: 650, delay, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'both' }
        return finish(panel.animate({ transform: [`translateY(${from})`, `translateY(${to})`] }, timing), 650 + delay)
      }

      document.documentElement.classList.add('is-loading')
      el.hidden = false
      if (cover) {
        await Promise.all([slide(rose, '100%', '0', 0), slide(navy, '100%', '0', 120)])
        cover()
      }

      // Show the name in the right font, but don't hold the page up for it.
      await Promise.race([document.fonts.load('600 1em "Alexandria Variable"').catch(() => {}), wait(800)])
      logo.animate({ opacity: [0, 1] }, { duration: 200, fill: 'forwards' })
      line.animate({ opacity: [0, 1] }, { duration: 200, fill: 'forwards' })
      line.firstElementChild.animate({ transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: 1250, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' })
      const fans = [...logo.children].map((layer, i) => {
        const rest = { transform: 'none', opacity: i ? 0 : 1 }
        const fanned = { transform: `translate(${i * 0.24}em, ${i * 0.13}em) skewX(-8deg) scaleX(0.8)`, opacity: LAYERS[i] }
        return layer.animate([
          { ...rest, offset: 0, easing: 'cubic-bezier(0.4, 0, 0.1, 1)' },
          { ...fanned, offset: 0.3 + i * 0.045 },
          { ...fanned, offset: 0.84, easing: 'cubic-bezier(0.7, 0, 0.2, 1)' },
          { ...rest, offset: 1 },
        ], { duration: FAN, fill: 'both' })
      })
      await finish(fans[0], FAN)
      await wait(250)
      const fade = { duration: 250, fill: 'forwards' }
      line.animate({ opacity: 0 }, fade)
      await finish(logo.animate({ opacity: 0 }, fade), 250)

      document.documentElement.classList.remove('is-loading')
      await Promise.all([slide(navy, '0', '-100%', 0), slide(rose, '0', '-100%', 120)])
      el.hidden = true
      el.getAnimations({ subtree: true }).forEach((animation) => animation.cancel())
    },
  }), [])

  return (
    <div className="loader" ref={root} hidden={startsHidden} aria-hidden="true">
      <div className="loader__panel loader__panel--rose" />
      <div className="loader__panel loader__panel--navy">
        <div className="loader__logo" dir="ltr">
          {LAYERS.map((opacity) => <div key={opacity} className="loader__layer"><SignalMark /><span>Nasser Cell</span></div>)}
        </div>
        <div className="loader__line"><span /></div>
      </div>
    </div>
  )
}
