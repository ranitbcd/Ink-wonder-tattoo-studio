import { useEffect } from 'react'
import { useReducedMotion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { site } from './data/site'
import { AboutAndServices, CareAndBooking, Galleries, Hero, LocationAndFooter, Navigation, Team } from './components/SiteSections'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })
  return <div className="progress-track" aria-hidden="true"><div className="progress-value" style={{ scaleX, transformOrigin: '0%' }} /></div>
}

export default function App() {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.title = site.seo.title
    const description = document.querySelector('meta[name="description"]') || document.createElement('meta')
    description.name = 'description'
    description.content = site.seo.description
    document.head.appendChild(description)

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'TattooParlor',
      name: site.name,
      telephone: site.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Akandakeshari Main Road, near Shapoorji Pallonji Sukhobristi, Patharghata, Rajarhat',
        addressLocality: 'New Town, Kolkata',
        postalCode: '700135',
        addressCountry: 'IN',
      },
      openingHours: 'Mo-Su 11:00-23:00',
      sameAs: [site.socials.instagram, site.socials.facebook],
      hasMap: site.socials.directions,
    }
    const schemaScript = document.createElement('script')
    schemaScript.type = 'application/ld+json'
    schemaScript.text = JSON.stringify(schema)
    document.head.appendChild(schemaScript)
    return () => schemaScript.remove()
  }, [])

  useEffect(() => {
    if (reduceMotion) return undefined
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [reduceMotion])

  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <AboutAndServices />
        <Galleries />
        <Team />
        <CareAndBooking />
        <LocationAndFooter />
      </main>
    </>
  )
}
