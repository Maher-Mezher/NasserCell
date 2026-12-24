import { useImperativeHandle, useRef } from 'react'
import SignalMark from '../ui/SignalMark.jsx'
import { finish } from './animate.js'
import './PageWipe.css'

const LAYERS = [0, 1, 2, 3, 4, 5]

// Two color panels that sweep up over the page. `play(swap)` calls `swap`
// while the screen is covered, then uncovers the new page.
export default function PageWipe({ ref }) {
  const root = useRef(null)

  useImperativeHandle(ref, () => ({
    async play(swap) {
      const el = root.current
      const move = (from, to, duration, easing) => {
        const animation = el.animate({ transform: [`translateY(${from})`, `translateY(${to})`] }, { duration, easing, fill: 'forwards' })
        return finish(animation, duration)
      }
      el.hidden = false
      el.querySelectorAll('.page-wipe__layer').forEach((layer, i) => {
        layer.animate(
          { transform: ['none', `translate(${i * 14}px, ${i * 7}px) skewX(-8deg)`, 'none'] },
          { duration: 900, delay: 200, easing: 'ease-in-out' },
        )
      })
      await move('100vh', '-100vh', 650, 'cubic-bezier(0.6, 0, 0.3, 1)')
      swap()
      await new Promise((r) => setTimeout(r, 180))
      await move('-100vh', '-200vh', 480, 'cubic-bezier(0.7, 0, 0.2, 1)')
      el.hidden = true
      el.getAnimations({ subtree: true }).forEach((a) => a.cancel())
    },
  }), [])

  return (
    <div className="page-wipe" ref={root} hidden aria-hidden="true">
      <div className="page-wipe__panel page-wipe__panel--first" />
      <div className="page-wipe__panel page-wipe__panel--second">
        {LAYERS.map((i) => <div key={i} className="page-wipe__layer" style={{ opacity: i ? 0.4 / i : 1, zIndex: -i }}><SignalMark /></div>)}
      </div>
    </div>
  )
}
