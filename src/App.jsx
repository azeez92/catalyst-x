import React from 'react'
import Navbars from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Catalyst from './components/Catalyst'
import CTA from './components/CTA'
import Register from './components/Register'
import Speaker from './components/Speaker'
import Footer from './components/Footer'
import Event from './components/Event-Details'

const App = () => {
  return (
    <div>
      <Navbars />
      
      <Hero />
       <CTA />
      <About />
      <Catalyst />
      <Speaker />
      <Register />
      <Event />
      <Footer />

    </div>
  )
}

export default App
