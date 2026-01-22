import React from 'react'
// Make sure the Navbar component exists at the correct path.
// If your components folder is outside 'app', update the import path accordingly.
// Example if 'components' is in 'src':
import Home from '@/components/Home';
import About from '@/components/About';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import BackToTopButton from '@/components/BackToTopButton';

const HomeData = () => {
  return (
    <div className='bg-gray-900 min-h-screen w-full items-center justify-center'>
      <div>        
        <Home />        
        <About />
        <Services />
        <Skills />
        <Projects />
        <Contact />
        <BackToTopButton />                
      </div>
    </div>
  )
}

export default HomeData;

