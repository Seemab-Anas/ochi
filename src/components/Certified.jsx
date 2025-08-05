import React from 'react'
import { RiCopyrightLine } from "react-icons/ri";

const Certified = () => {
  return (
    <div className='sticky top-0 w-full h-[90vh] flex items-center justify-between p-14'>
        <div className='h-[50vh] w-[48%] bg-[#004D43] rounded-2xl relative flex items-center justify-center'>
            <img src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className='button absolute bottom-5 left-5 flex items-center justify-center text-[#CDEA68] border-[#CDEA68]'><RiCopyrightLine />2019-2022</button>
        </div>
        <div className='h-[50vh] w-[25%] bg-[#212121] rounded-2xl relative flex items-center justify-center'>
            <img src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
            <button className='button absolute bottom-5 left-5 flex items-center justify-center text-white border-white'><RiCopyrightLine />2019-2022</button>
        </div>
        <div className='h-[50vh] w-[25%] bg-[#212121] rounded-2xl relative flex items-center justify-center'>
            <img src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" className='w-[30%]' alt="" />
            <button className='button absolute bottom-5 left-5 flex items-center justify-center text-white border-white'><RiCopyrightLine />2019-2022</button>
        </div>
    </div>
  )
}

export default Certified
