import React from 'react'
import { useState } from 'react'

const ToggleBtn = ({toggle,handleToggle,setDarkMode,DarkMode})=>{
  
    return (
        <> 
        <div  className=" dark:bg-slate-800 flex items-center justify-center h-screen bg-gray-100 ">

            {
                toggle ?
                <button onClick={(e)=>{setDarkMode(!DarkMode);handleToggle()}} className="bg-blue-500 hover:bg-blue-700 text-white font-bold w-10 h-5 py-2 p-0.5  rounded-xl flex items-center justify-end">
                   <span className="flex flex-col items-center justify-center rounded-[50%] h-4 w-4 bg-white"></span>
                </button>
                :
                <button onClick={(e)=>{setDarkMode(!DarkMode);handleToggle()}} className="dark:bg-slate-600 bg-gray-500 hover:bg-gray-700 text-white font-bold w-10 h-5 py-2 p-0.5  rounded-xl flex items-center justify-start">
                    <span className="dark:bg-white bg-gray-300 flex flex-col items-center justify-center rounded-[50%] h-4 w-4"></span>
                </button>
            }
            </div> 
        </>
    )
}
export default ToggleBtn;