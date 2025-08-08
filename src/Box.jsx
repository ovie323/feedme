import React from 'react'
import { FaPerson } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";

function Box() {
  return (
    <>

    <div className='h-[200px] w-full bg-[#5f8670]'>

        <div className='h-[200px] w-full bg-[#5f8670 flex gap-[25px]'>

        <div className='h-[80px] w-[100px] bg-[oranged] text-4xl text-[red]'><h1>Feed</h1></div>
        <div className='h-[80px] w-[100px] ml-[-45px] text-4xl text-white'><h1>Me</h1></div>
        <div className='h-[80px] w-[900px] flex justify-center'>
        <div className='h-[80px] w-[100px] text-center text-white'><a href="">About</a></div>
        <div className='h-[80px] w-[100px] text-center text-white'><a href="">Restaurants</a></div>
        <div className='h-[80px] w-[100px] text-center text-white'><a href="">FaQs</a></div>

      </div>

     <div className='h-[80px] w-[80px] mt-[5px]'>undifined</div>
     <div className='h-[60px] w-[60px] bg-orange-500 rounded-full text-3xl items-center text-white'><FaCartArrowDown /></div>
     <div className='h-[60px] w-[60px] bg-orange-500 rounded-full text-4xl text-white items-center mt-2px'><FaPerson /></div>


        </div>








    </div>
    
    
    
    
    
    </>
  )
}

export default Box