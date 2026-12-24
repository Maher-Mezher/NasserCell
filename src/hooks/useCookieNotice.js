import { useCallback, useEffect, useState } from 'react'
import { forgetVisitor, rememberVisitor } from '../data/visitorCookie.js'

const STORAGE_KEY = 'nassercell-cookies'

function savedChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null // Storage can be blocked.
  }
}

// Asks once, when a new visitor starts scrolling, so the message never
// covers the buttons in the opening section.
export default function useCookieNotice() {
  const [choice, setChoice] = useState(savedChoice) // 'accepted', 'rejected' or null
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (choice === 'accepted') rememberVisitor()
    if (choice === 'rejected') forgetVisitor()
  }, [choice])

  useEffect(() => {
    if (choice || open) return
    const onScroll = () => window.scrollY > window.innerHeight * 0.5 && setOpen(true)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [choice, open])

  const choose = useCallback((value) => {
    setOpen(false)
    setChoice(value)
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // It will ask again on the next visit.
    }
  }, [])
  return { open, choose }
}
