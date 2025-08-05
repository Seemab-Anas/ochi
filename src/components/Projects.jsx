import React, { useRef } from 'react'
import { FaCircle } from "react-icons/fa";
import './Button.css'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Projects = () => {
    
    
  return (
    <div className='relative z-40 bg-[#F1F1F1] w-full py-14 flex flex-col font-["Neue_Montreal"]'>
      <h1 className='text-[3.5vw] text-[#212121] px-14 mb-8'>Featured projects</h1>
      <div className='w-full border-t-[1px] border-[#21212164]'></div>
      <div className="card-row p-14 flex justify-between ">

        <div className="relative card-container h-[95vh] w-[49%] flex flex-col justify-evenly ">
            <h4 className='flex items-center gap-2'><span className='inline-block text-[0.8vw]'><FaCircle /></span>FYDE</h4>
            <div className="card w-full h-[80%] bg-[url('https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-663x551.png')] rounded-2xl"></div>
            <div className="about flex gap-2">
                <button class="button">AUDIT</button>
                <button class="button">COPY WRITING</button>
                <button class="button">SALES DECK</button>
                <button class="button">SLIDES DESIGN</button>
            </div>
        </div>
        <div className="relative card-container h-[95vh] w-[49%] flex flex-col justify-evenly ">
            <h4 className='flex items-center gap-2'><span className='inline-block text-[0.8vw]'><FaCircle /></span>VISE</h4>
            <div className="card w-full h-[80%] bg-[url('https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg')] rounded-2xl"></div>
            <div className="about flex gap-2">
                <button class="button">AGENCY</button>
                <button class="button">COMPANY PRESENTATION</button>
            </div>
        </div>

      </div>
      <div className="card-row p-14 flex justify-between ">

        <div className="relative card-container h-[95vh] w-[49%] flex flex-col justify-evenly ">
            <h4 className='flex items-center gap-2'><span className='inline-block text-[0.8vw]'><FaCircle /></span>TRAWA</h4>
            <div className="card w-full h-[80%] bg-[url('https://ochi.design/wp-content/uploads/2023/08/Frame-3875-663x551.jpg')] rounded-2xl"></div>
            <div className="about flex gap-2">
                <button class="button">BRAND IDENTITY</button>
                <button class="button">DESIGN RESEARCH</button>
                <button class="button">INVERSTOR DECK</button>
            </div>
        </div>
        <div className="relative card-container h-[95vh] w-[49%] flex flex-col justify-evenly ">
            <h4 className='flex items-center gap-2'><span className='inline-block text-[0.8vw]'><FaCircle /></span>PREMIUM BLEND</h4>
            <div className="card w-full h-[80%] bg-[url('https://ochi.design/wp-content/uploads/2022/12/PB-Front-4-663x551.png')] rounded-2xl"></div>
            <div className="about flex gap-2">
                <button class="button">BRANDED TAMPLATE</button>
            </div>
        </div>

      </div>
    </div>
  )
}

export default Projects
