import { create } from "zustand";
const gettheme=()=>{
 const storedtheme = localStorage.getItem("chat-theme")
 return storedtheme===null?"dark":storedtheme
}
export const useThemestore = create((set)=>({
    theme:gettheme(),
    settheme:(theme)=>{
        localStorage.setItem("chat-theme",theme)
        set({theme})
    }
    
}));