import React, { useState, useEffect } from "react";
import ToggleBtn from "./toggleBtn";

const Toggle = ()=>{
    const [isToggled, setIsToggled] = useState(false);
      const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark" 
      );

      const handleToggle = ()=>{
        setIsToggled(!isToggled);
      }

      const toggleDarkMode = ()=>{
        const newDarkMode = !darkMode;
        setDarkMode(newDarkMode);

        if(newDarkMode){
            localStorage.setItem("theme", "dark");
        }else{
            localStorage.setItem("theme", "light");
        }
      }

      useEffect(()=>{
        if(darkMode){
            document.documentElement.classList.add("dark");
        }else{
            document.documentElement.classList.remove("dark");
        }
      },[darkMode])
    return (
        <>
        <ToggleBtn toggle={isToggled} handleToggle={handleToggle} setDarkMode={toggleDarkMode} DarkMode={darkMode} />
        </>
    )
}

export default Toggle;