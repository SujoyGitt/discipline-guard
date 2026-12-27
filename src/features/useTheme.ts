import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const UseTheme = () => { 

  const [theme,setTheme] = useState<Theme>(()=>{
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === "light" ? "light" : "dark";
  });

  console.log(localStorage.getItem('theme'));

  const toggleTheme = ()=>{
    setTheme(prev=>prev === "dark"? "light" : "dark")
  }
  
  useEffect(() => {
   localStorage.setItem('theme',theme);
    document.body.dataset.theme = theme;
  }, [theme])
  


  return {theme,toggleTheme};
}

export default UseTheme
