import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import HowItWorks from './components/HowItWorks.jsx' // Importamos el nuevo componente
import Stats from './components/Stats.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks /> 
      <Stats />
      <Footer />
    </div>
  )
}

export default App