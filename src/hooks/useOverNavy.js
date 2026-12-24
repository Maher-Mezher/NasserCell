import { useLayoutEffect, useState } from 'react'

// Tells the see-through header whether a dark section is behind it.
// `page` makes it check again when another page is shown.
export default function useOverNavy(header, page) {
  const [overNavy, setOverNavy] = useState(true)

  useLayoutEffect(() => {
    const check = () => {
      const middle = header.current.offsetHeight / 2
      const sections = document.querySelectorAll('main .on-navy, .footer')
      setOverNavy([...sections].some((section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= middle && bottom > middle
      }))
    }
    check()
    const resize = new ResizeObserver(check)
    resize.observe(document.body)
    window.addEventListener('scroll', check, { passive: true })
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', check)
    }
  }, [header, page])

  return overNavy
}
