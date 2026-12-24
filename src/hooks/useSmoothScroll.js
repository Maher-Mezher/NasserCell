import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect, useRef } from 'react'

// Smooth scrolling for the whole page. Lenis turns itself down
// for visitors who ask their device for reduced motion.
export default function useSmoothScroll() {
  const lenis = useRef(null)

  useEffect(() => {
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.1, // Mouse and trackpad. Lower is smoother and slower.
      syncTouch: true, // Phones and tablets.
      syncTouchLerp: 0.075, // How softly the page glides after a swipe.
      // Pulling down at the top stays native, so pull-to-refresh works.
      // Two fingers are left to the map.
      virtualScroll: ({ event, deltaY }) => !(event.type.includes('touch') && (event.touches.length > 1 || (deltaY < 0 && window.scrollY <= 0))),
    })
    lenis.current = instance
    return () => {
      instance.destroy()
      lenis.current = null
    }
  }, [])

  return lenis
}
