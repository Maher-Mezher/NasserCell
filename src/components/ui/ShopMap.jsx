import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Map as MapView, Marker, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { shop } from '../../data/shop.js'
import { useLanguage } from '../../i18n/useLanguage.js'
import { loadMapStyle } from './mapStyle.js'
import SignalMark from './SignalMark.jsx'
import './ShopMap.css'

setWorkerUrl(workerUrl)

const COUNTRY = { center: [35.86, 33.87], zoom: 7.4 } // All of Lebanon.
const STREET = 16
const CREDIT = 5000 // How long the map credit stays open, in milliseconds.

function flyToShop(map) {
  map.flyTo({ center: shop.location, zoom: STREET, duration: 3500, curve: 1.3 })
}

// Starts with the whole country, then flies to the shop once it is on screen.
// `replay()` zooms out and flies there again. `onFail` runs if the map can't be shown.
export default function ShopMap({ ref, onFail }) {
  const { t, lang } = useLanguage()
  const box = useRef(null)
  const map = useRef(null)
  const [pin] = useState(() => document.createElement('div'))

  useEffect(() => {
    let closed = false
    let seen = null
    let timer
    loadMapStyle(lang).then((style) => {
      if (closed) return
      const view = new MapView({
        container: box.current,
        style,
        ...COUNTRY,
        maxZoom: 18,
        // The map data is free if its makers are credited, so keep this.
        attributionControl: { compact: true },
        dragRotate: false,
        pitchWithRotate: false,
        scrollZoom: false, // The mouse wheel keeps scrolling the page.
        cooperativeGestures: true, // One finger scrolls the page, two move the map.
        locale: {
          'Map.Title': t.visit.mapTitle,
          'CooperativeGesturesHandler.MobileHelpText': t.visit.mapTouch,
        },
      })
      view.touchZoomRotate.disableRotation()
      map.current = view
      new Marker({ element: pin }).setLngLat(shop.location).addTo(view)
      view.once('load', () => {
        seen = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return
          seen.disconnect()
          flyToShop(view)
          // Shrinks the credit to its small "i" button, which opens it again.
          timer = setTimeout(() => box.current.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'), CREDIT)
        }, { threshold: 0.4 })
        seen.observe(box.current)
      })
    }).catch(() => {
      if (!closed) onFail()
    })
    return () => {
      closed = true
      seen?.disconnect()
      clearTimeout(timer)
      map.current?.remove()
      map.current = null
    }
  }, [lang, t, pin, onFail])

  useImperativeHandle(ref, () => ({
    replay() {
      const view = map.current
      if (!view) return
      if (view.getZoom() < 11) return flyToShop(view)
      view.easeTo({ center: shop.location, zoom: 10, duration: 1100 })
      view.once('moveend', () => flyToShop(view))
    },
  }), [])

  return (
    <div className="shop-map">
      <div className="shop-map__view" ref={box} />
      {createPortal(<div className="shop-map__pin" aria-hidden="true"><SignalMark plain /></div>, pin)}
      <div className="shop-map__zoom">
        <button type="button" aria-label={t.visit.zoomIn} onClick={() => map.current?.zoomIn()}>+</button>
        <button type="button" aria-label={t.visit.zoomOut} onClick={() => map.current?.zoomOut()}>−</button>
      </div>
    </div>
  )
}
