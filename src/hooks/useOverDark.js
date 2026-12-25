import { useLayoutEffect, useState } from 'react'

let paint

// Brightness from 0 (black) to 1 (white). Navy is about 0.1.
const brightness = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255

// The brightness of the part of a picture that is behind `box`.
function pictureBrightness(img, box) {
  const area = img.getBoundingClientRect()
  // The picture fills its frame, so its edges can be cropped (object-fit: cover).
  const scale = Math.max(area.width / img.naturalWidth, area.height / img.naturalHeight)
  const x = (box.left - area.left - (area.width - img.naturalWidth * scale) / 2) / scale
  const y = (box.top - area.top - (area.height - img.naturalHeight * scale) / 2) / scale
  if (!paint) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 4
    paint = canvas.getContext('2d', { willReadFrequently: true })
  }
  paint.clearRect(0, 0, 4, 4)
  paint.drawImage(img, x, y, box.width / scale, box.height / scale, 0, 0, 4, 4)
  const { data } = paint.getImageData(0, 0, 4, 4)
  let total = 0
  let count = 0
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue // Outside the picture.
    total += brightness(data.subarray(i, i + 3))
    count++
  }
  return count ? total / count : 1
}

function isDarkBehind(el) {
  const box = el.getBoundingClientRect()
  for (const behind of document.elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)) {
    if (behind.closest('.header, .page-wipe')) continue
    if (behind.matches('img') && behind.naturalWidth) return pictureBrightness(behind, box) < 0.33
    const [r, g, b, alpha = 1] = getComputedStyle(behind).backgroundColor.match(/[\d.]+/g).map(Number)
    if (alpha > 0.5) return brightness([r, g, b]) < 0.33
  }
  return false
}

// Tells whether navy, or another dark color, is right behind an element.
// `page` makes it check again when another page is shown.
export default function useOverDark(ref, page) {
  const [overDark, setOverDark] = useState(true)

  useLayoutEffect(() => {
    const check = () => {
      if (ref.current.offsetWidth) setOverDark(isDarkBehind(ref.current))
    }
    check()
    const resize = new ResizeObserver(check)
    resize.observe(document.body)
    window.addEventListener('scroll', check, { passive: true })
    document.addEventListener('load', check, true) // Pictures that arrive late.
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', check)
      document.removeEventListener('load', check, true)
    }
  }, [ref, page])

  return overDark
}
