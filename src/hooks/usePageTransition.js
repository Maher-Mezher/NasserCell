import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { linkPause } from '../data/motion.js'
import { pageOf } from '../i18n/paths.js'

// The same page in the other language is not a new page.
const samePage = (a, b) => pageOf(a.pathname) === pageOf(b.pathname)

// Keeps showing the old page until the wipe covers the screen.
// Filters and section links stay on the same page, so they skip the wipe.
export default function usePageTransition() {
  const location = useLocation()
  const [shown, setShown] = useState(location)
  const latest = useRef(location)
  const playing = useRef(false)
  const wipe = useRef(null)
  const skipWipe = useRef(false) // Set it to true when something else covers the next change.

  useEffect(() => {
    latest.current = location
    if (samePage(location, shown) || playing.current) return
    const swap = () => setShown(latest.current)
    if (skipWipe.current) {
      skipWipe.current = false
      return swap()
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return swap()
    playing.current = true
    const pause = new Promise((resolve) => setTimeout(resolve, linkPause))
    pause.then(() => wipe.current.play(swap)).then(() => {
      playing.current = false
      swap() // Catches a click made while the wipe was running.
    })
  }, [location, shown])

  return { location: samePage(location, shown) ? location : shown, wipe, skipWipe }
}
