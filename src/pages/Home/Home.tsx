import Hero from '../../components/sections/Hero/Hero'
import AboutPreview from '../../components/sections/AboutPreview/AboutPreview'
import Skills from '../../components/sections/Skills/Skills'
import Services from '../../components/sections/Services/Services'
import Projects from '../../components/sections/Projects/Projects'
import ContactCTA from '../../components/sections/ContactCTA/ContactCTA'

import './Home.css'

function Home(): React.JSX.Element {
  return (
    <main className="home" id="home">
      <Hero />
      <AboutPreview />
      <Skills />
      <Services />
      <Projects />
      <ContactCTA />
    </main>
  )
}

export default Home