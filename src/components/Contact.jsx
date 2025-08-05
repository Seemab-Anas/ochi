import React, { useEffect, useState } from 'react'

const Contact = () => {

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
    <div className='sticky top-[-40vh] h-[140vh] w-full bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl flex items-center justify-center flex-col text-[#212121]'>
        <h1 className='font-["Founders_Grotesk"] text-[12vw] leading-none  transform scale-x-[80%] tracking-tight' data-scroll-section>READY</h1>
        <h1 className='font-["Founders_Grotesk"] text-[12vw] leading-none  transform scale-x-[80%] tracking-tight'>TO START</h1>
        <h1 className='font-["Founders_Grotesk"] text-[12vw] leading-none  transform scale-x-[80%] tracking-tight'>THE PROJECT?</h1>

        <div className='absolute top-[40%] left-[38%] transform translate-x-[-50%] translate-y-[-50%] flex gap-6' data-scroll-section data-scroll data-scroll-speed="0.5">
                    <div className="eye bg-white rounded-full w-[11vw] h-[11vw] flex items-center justify-center">
                          <div className="black bg-[#212121] w-[8vw] h-[8vw] rounded-full flex items-center justify-center relative">
                            <div className='w-full' style={{transform: `rotate(${rotate}deg)`}}>
                              <div className="ball w-[1.3vw] h-[1.3vw] bg-white rounded-full"></div>
                            </div>
                          </div>
                    </div>
                    <div className="eye bg-white rounded-full w-[11vw] h-[11vw] flex items-center justify-center">
                          <div className="black bg-[#212121] w-[8vw] h-[8vw] rounded-full flex items-center justify-center relative">
                            <div className='w-full' style={{transform: `rotate(${rotate}deg)`}}>
                              <div className="ball w-[1.3vw] h-[1.3vw] bg-white rounded-full"></div>
                            </div>
                          </div>
                    </div>
            </div>
    </div>

  )
}

export default Contact