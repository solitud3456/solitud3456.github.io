/* ============================================================================
   APP  —  the page assembly.
   ----------------------------------------------------------------------------
   This file just stacks the sections in order. To reorder the page, move the
   lines below up or down. To temporarily hide a section, delete its line
   (or put {/* ... *​/} around it).
   ========================================================================== */

import Layout from './components/Layout.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Presentation from './components/Presentation.jsx'
import MossAndIron from './components/MossAndIron.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import PortfolioAlley from './components/PortfolioAlley.jsx'
import Timeline from './components/Timeline.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Presentation />
      <MossAndIron />
      <Projects />
      <Skills />
      <PortfolioAlley />
      <Timeline />
      <Contact />
    </Layout>
  )
}
