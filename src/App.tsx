import { useEffect } from 'react'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'
import { About, Contact, Education, Experience, Footer, Skills } from './components/Sections'
import { applyLanguage, langFromPath } from './i18n'

export default function App() {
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
