import Hero from '../../components/Hero/Hero'
import AboutPreview from '../../components/AboutPreview/AboutPreview'
import Skills from '../../components/Skills/Skills'
import Services from '../../components/Services/Services'
import Projects from '../../components/Projects/Projects'
import ContactCTA from '../../components/ContactCTA/ContactCTA'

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