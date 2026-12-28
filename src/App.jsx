import SmokeCursor from './components/SmokeCursor'
import { useLenisScroll } from './hooks/useLenisScroll'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'

function App() {
  useLenisScroll()

  return (
    <>
      <div className="min-h-screen font-inter relative" style={{ background: 'var(--primary)' }}>
        <SmokeCursor />
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  )
}

export default App