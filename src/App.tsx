import { useEffect } from 'react'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'
import { About, Contact, Education, Experience, Footer, Skills } from './components/Sections'
import { applyLanguage, langFromPath } from './i18n'

export default function App() {
  // Selected entrances (section titles, screenshots, charts, flows) play once, when they first scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.setAttribute('data-in', '')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onPop = () => applyLanguage(langFromPath(location.pathname), false)
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
