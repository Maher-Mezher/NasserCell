import { useCallback, useEffect, useRef } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import CookieNotice from './components/layout/CookieNotice.jsx'
import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import { reducedMotion } from './components/layout/animate.js'
import Loader from './components/layout/Loader.jsx'
import PageWipe from './components/layout/PageWipe.jsx'
import { linkGlide, linkPause } from './data/motion.js'
import useCookieNotice from './hooks/useCookieNotice.js'
import usePageTransition from './hooks/usePageTransition.js'
import useSmoothScroll from './hooks/useSmoothScroll.js'
import { pageOf } from './i18n/paths.js'
import { useLanguage } from './i18n/useLanguage.js'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Privacy from './pages/Privacy.jsx'
import Products from './pages/Products.jsx'

// Starts gently, speeds up, then slows to a soft stop.
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

export default function App() {
  const { t, path } = useLanguage()
  const { location, wipe, skipWipe } = usePageTransition()
  const pathname = pageOf(location.pathname)
  const cookies = useCookieNotice()
  const lenis = useSmoothScroll()
  const navigate = useNavigate()
  const loader = useRef(null)
  const loading = useRef(false)
  const main = useRef(null)
  const firstLocation = useRef(location)
  const lastPath = useRef(pathname)

  // After a link: a short pause, then glide to its section or to the top.
  // A new page, or the first visit, starts in the right place straight away.
  useEffect(() => {
    const { hash, state } = location
    const newPage = lastPath.current !== pathname
    lastPath.current = pathname
    if (newPage) main.current.focus({ preventScroll: true })
    const go = (options) => {
      const target = hash && document.getElementById(hash.slice(1))
      lenis.current.resize() // The new page can be longer or shorter.
      lenis.current.scrollTo(target || 0, { force: true, ...options })
    }
    if (newPage || location === firstLocation.current) return go({ immediate: true })
    if (state?.keepScroll) return
    const timer = setTimeout(go, linkPause, { duration: linkGlide, easing: easeInOut })
    return () => clearTimeout(timer)
  }, [location, pathname, lenis])

  const playLoader = useCallback(async (options) => {
    lenis.current.lock() // No scrolling behind the loader.
    if (loading.current) return
    loading.current = true
    await loader.current.play(options)
    lenis.current?.unlock()
    loading.current = false
  }, [lenis])

  // The loader plays when the site opens or is refreshed.
  useEffect(() => {
    if (!reducedMotion()) playLoader()
  }, [playLoader])

  // The logo plays it again, and brings visitors to the top of the home page.
  const goHome = (event) => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || reducedMotion()) return
    event.preventDefault()
    const cover = () => {
      skipWipe.current = pathname !== '/'
      lenis.current.scrollTo(0, { immediate: true, force: true })
      navigate(path('/'), { state: { keepScroll: true } })
    }
    setTimeout(playLoader, linkPause, { cover })
  }

  return (
    <>
      <a className="skip-link" href="#main">{t.nav.skip}</a>
      <Header page={pathname} onLogo={goHome} />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes location={location}>
          <Route path="/ar?" element={<Home />} />
          <Route path="/ar?/products" element={<Products />} />
          <Route path="/ar?/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {cookies.open && <CookieNotice onChoose={cookies.choose} />}
      <PageWipe ref={wipe} />
      <Loader ref={loader} />
    </>
  )
}
