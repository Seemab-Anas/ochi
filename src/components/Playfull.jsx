import React, { useEffect, useState } from 'react'
import poster from '../assets/poster.jpg'

const Playfull = () => {

  const [rotate, setRotate] = useState(0)

  useEffect(() => {
    window.addEventListener("mousemove",(e)=>{
        let mouseX = e.clientX;
        let mouseY = e.clientY;

        let deltaX = mouseX - window.innerWidth/2;
        let deltaY = mouseY - window.innerHeight/2;

        var angle = Math.atan2(deltaY,deltaX) * (180/Math.PI) -180;
        setRotate(angle)
        console.log(angle)
    })
  },)

  return (
    <div className='relative z-20 w-full h-screen overflow-hidden' data-scroll-section data-scroll data-scroll-speed="-1">
        <div className='relative w-full h-full bg-cover bg-center' style={{ backgroundImage: `url(${poster})` }}>
            <div className='absolute top-[40%] left-[50%] transform translate-x-[-50%] translate-y-[-50%] flex gap-6'>
                    <div className="eye bg-white rounded-full w-[14vw] h-[14vw] flex items-center justify-center">
                          <div className="black bg-[#212121] w-[9vw] h-[9vw] rounded-full flex items-center justify-center relative">
                            <h4 className='absolute transform top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] font-[Neue_Montreal] text-white'>PLAY</h4>
                            <div className='w-full' style={{transform: `rotate(${rotate}deg)`}}>
                              <div className="ball w-[1.3vw] h-[1.3vw] bg-white rounded-full"></div>
                            </div>
                          </div>
                    </div>
                    <div className="eye bg-white rounded-full w-[14vw] h-[14vw] flex items-center justify-center">
                          <div className="black bg-[#212121] w-[9vw] h-[9vw] rounded-full flex items-center justify-center relative">
                            <h4 className='absolute transform top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] font-[Neue_Montreal] text-white'>PLAY</h4>
                            <div className='w-full' style={{transform: `rotate(${rotate}deg)`}}>
                              <div className="ball w-[1.3vw] h-[1.3vw] bg-white rounded-full"></div>
                            </div>
                          </div>
                    </div>
            </div>
        </div>
    </div>
  )
}

export default Playfull
