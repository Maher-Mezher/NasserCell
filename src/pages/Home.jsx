import usePageTitle from '../hooks/usePageTitle.js'
import { useLanguage } from '../i18n/useLanguage.js'
import About from '../sections/About.jsx'
import Carriers from '../sections/Carriers.jsx'
import Categories from '../sections/Categories.jsx'
import Channel from '../sections/Channel.jsx'
import Hero from '../sections/Hero.jsx'
import Reviews from '../sections/Reviews.jsx'
import Services from '../sections/Services.jsx'
import Visit from '../sections/Visit.jsx'

export default function Home() {
  const { t } = useLanguage()
  usePageTitle(t.meta.home)
  return (
    <>
      <Hero />
      <About />
      <Carriers />
      <Categories />
      <Services />
      <Channel />
      <Reviews />
      <Visit />
    </>
  )
}
