import usePageInfo from '../hooks/usePageInfo.js'
import About from '../sections/About.jsx'
import Carriers from '../sections/Carriers.jsx'
import Categories from '../sections/Categories.jsx'
import Channel from '../sections/Channel.jsx'
import Hero from '../sections/Hero.jsx'
import Reviews from '../sections/Reviews.jsx'
import Services from '../sections/Services.jsx'
import Visit from '../sections/Visit.jsx'

export default function Home() {
  usePageInfo('home')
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
