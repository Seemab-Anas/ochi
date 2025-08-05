import React from 'react'
import { FaArrowUp } from "react-icons/fa";

const About = () => {
  return (
    <div className='relative z-30 -mt-[49vh] rounded-t-3xl w-full py-20 bg-[#CDEA68] text-black font-["Neue_Montreal"]' data-scroll-section data-scroll data-scroll-speed="0.7">
        <div>
            <h1 className='px-14 font-light text-[4vw] leading-[4vw] '>Ochi is a strategic partner for fast-growing tech businesses that need to <u>raise funds</u>, <u>sell products</u>, <u>explain complex ideas</u>, and <u>hire great people.</u></h1>
            <div className='w-full border-[2px] border-[#4953223b] mt-16 px-14 pt-4 pb-32 flex justify-between'>
                <div>
                    <p>What you can expect:</p>
                </div>
                <div className='flex flex-col gap-10 w-1/5 font-light ml-40'>
                    <p>We create tailored presentations to help you persuade your colleagues, clients, or investors. Whether it's live or digital, delivered for one or a hundred people.</p>
                    <p>We believe the mix of strategy and design (with a bit of coffee) is what makes your message clear, convincing, and captivating.</p>
                </div>
                <div className='flex flex-col-reverse mr-32 font-light'>
                    <a href="#" className='underline'>Instagram</a>
                    <a href="#" className='underline'>Behance</a>
                    <a href="#" className='underline'>Facebook</a>
                    <a href="#" className='underline'>LinkedIn</a>
                    <span className='mb-6'>S:</span>
                </div>
            </div>
            <div className='px-14 py-3 flex'>
                <div className='w-1/2'>
                    <h1 className='text-[4vw] tracking-tight font-medium'>Our approach:</h1>
                    <button className='text-white bg-black rounded-full px-6 py-4 flex gap-4 items-center font-light text-sm'>READ MORE <span className="w-8 h-8 rounded-full flex justify-center items-center transform rotate-45 bg-white text-black"><FaArrowUp/></span></button>
                </div>
                <div className='h-[70vh] w-1/2 bg-center bg-cover bg-[url("https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-663x469.jpg")] rounded-3xl'>

                </div>
            </div>
        </div>      
    </div>
  )
}

export default About
