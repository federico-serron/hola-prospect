import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Beans from './components/Beans.jsx'
import Gallery from './components/Gallery.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Beans />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
