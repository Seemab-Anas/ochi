import React from 'react'
import Navbar from './components/Navbar'
import Landingpage from './components/Landingpage'
import Marque from './components/Marque'
import About from './components/About'
import Playfull from './components/Playfull'
import Projects from './components/Projects'
import Certified from './components/Certified'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';

const App = () => {

const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className='w-full min-h-screen bg-[#F1F1F1]'>
      <Navbar />
      <Landingpage />
      <Marque />
      <About />
      <Playfull />
      <Projects />
      <Certified />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
