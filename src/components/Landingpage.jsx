import React from "react";
import { FaArrowUp } from "react-icons/fa";

const Landingpage = () => {
  return (
    <div className="w-full h-screen pt-1 " data-scroll-section data-scroll data-scroll-speed="-0.5">
      <div className="textStruct mt-48 px-14">
        {["WE CREATE", "EYE-OPENING", "PRESENTATION"].map((item, index) => {
          return (
            <div className="masker">
              <div className="w-fit flex items-end overflow-hidden">
                {
                  index===1 && (
                    <div className="landing-back mr-[1vw] w-[8vw] rounded-md h-[5.7vw] -top-[1.2vw] relative "></div>
                  )
                }
                <h1 className="text-[#212121] pt-[2vw] -mb-[1vw] tracking-tighter uppercase text-[9vw] leading-[.75] font-semibold font-['Founders_Grotesk']" key={index}>
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t-[1px] border-zinc-400 w-full mt-11 flex justify-between items-center py-5 px-14">
        {["For public and private companies","From the first pitch to IPO"].map((item)=>(
          <p className="font-normal leading-none tracking-tight">{item}</p>
        ))}
        <div className="flex justify-center items-center gap-2">
          <div className="px-4 py-1 border-[1px] border-zinc-800 rounded-full">START THE PROJECT</div>
          <div className="w-9 h-9 border-[1px] border-zinc-800 rounded-full flex justify-center items-center transform rotate-45"><FaArrowUp/></div>
        </div>
      </div>
    </div>
  );
};

export default Landingpage;
