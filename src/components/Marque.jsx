import { motion } from 'framer-motion'
import React from 'react'

const Marque = () => {
  return (
    <div>
      <div className='bg-[#004D43] py-20 overflow-hidden w-full rounded-tr-3xl rounded-tl-3xl' data-scroll-section data-scroll data-scroll-speed="0.1">
        <div className='border-t-2 pt-10 border-b-2 border-zinc-400 text-white font-["Founders_Grotesk"] flex  gap-10 text-[14vw] whitespace-nowrap'>
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease: "linear",repeat: Infinity, duration:9}} className='leading-[8vw] pt-[2.5vw] transform inline-block'>WE ARE OCHI</motion.h1>
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease: "linear",repeat: Infinity, duration:9}} className='leading-[8vw] pt-[2.5vw] transform inline-block'>WE ARE OCHI</motion.h1>
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease: "linear",repeat: Infinity, duration:9}} className='leading-[8vw] pt-[2.5vw] transform inline-block'>WE ARE OCHI</motion.h1>
        </div>
      </div>
    </div>
  )
}

export default Marque
