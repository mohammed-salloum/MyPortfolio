import Hero from '../../components/sections/Home/Hero/Hero'
import AboutPreview from '../../components/sections/Home/AboutPreview/AboutPreview'
import DevelopmentProcess from '../../components/sections/Home/DevelopmentProcess/DevelopmentProcess'
import Skills from '../../components/sections/Home/Skills/Skills'
import Services from '../../components/sections/Home/Services/Services'
import Projects from '../../components/sections/Home/Projects/Projects'
import ByTheNumbers from '../../components/sections/Home/ByTheNumbers/ByTheNumbers'
import ContactCTA from '../../components/sections/Home/ContactCTA/ContactCTA'

import './Home.css'

function Home(): React.JSX.Element {
  return (
    <main className="home" id="home">
      <Hero />
      <AboutPreview />
      <DevelopmentProcess />
      <Skills />
      <Services />
      <Projects />
      <ByTheNumbers />
      <ContactCTA />
    </main>
  )
}

export default Home