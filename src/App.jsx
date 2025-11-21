import './App.css'
import { Header } from './components/Header.jsx'
import { Carousel } from './components/Carousel.jsx'
import { SmoothFollower } from './components/SmoothFollower.jsx'
import { useState } from 'react'
import { motion } from 'framer-motion'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return ( <div className='relative overflow-hidden mb-10'>
  {!menuOpen && <SmoothFollower/>}
  <div className='trigger-round absolute w-full flex justify-end -top-8 -right-10 z-1001'>
    <motion.div 
      animate={{ 
        scale: menuOpen ? 0.55 : 1,
      }}

      transition={{

        duration: 0.6,
        ease: [0.22, 1, 0.36, 1], 
      }} 
      
     className={`relative border-2 ${menuOpen ? "border-[#E9C6DD]" : "border-black"} transition-all duration-400 ease-out w-35 h-35 md:w-40 md:h-40 mr-1 rounded-full`}
    />
  </div>
    <Header open={menuOpen} setOpen={setMenuOpen} />
    <>
      <div className='hero mt-24 flex justify-center z-3'>
          <h1 className='lext-5xl lg:text-6xl font-bold text-center'>
            BECOMING A<br/> WEBFLOW WIZARD <br/>
          <p className='text-m lg:text-xl font-normal font-sans'>Interactions, Layout, & Custom Code</p>
          </h1>
      </div>
      <Carousel />
      <p>.</p>
    </>
  </div>)
}

export default App
