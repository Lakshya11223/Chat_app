import React, { useEffect } from 'react'
import Navbar from "./Components/Navbar.jsx"
import { Routes, Route, Navigate } from 'react-router-dom'
import {LoaderCircle} from "lucide-react"
import { Signup } from "./Pages/Signup.jsx"
import { Pagelogin } from "./Pages/Pagelogin.jsx"
import { Profile } from "./Pages/Profile.jsx"
import { Home } from "./Pages/Home.jsx"
import { Setting } from "./Pages/Setting.jsx"
import {useAuthstore} from "./Store/useAuthstore.js"
import {useThemestore} from "./Store/useThemestore.js"
import {Toaster} from 'react-hot-toast'
function App() {
  const {isAuthenticated,check,islogout,isloading} = useAuthstore();
  const {theme,settheme} = useThemestore();
  useEffect( ()=>{
    check();
  },[check])
 
  if(isloading && !isAuthenticated){
    return(
      <div className='h-screen w-screen flex items-center justify-center'>
          <LoaderCircle className='size-10 animate-spin'/>
      </div>
     )
  }
  console.log(isAuthenticated);

  return (
    <div data-theme={theme}>
      <Toaster position="top-right" reverseOrder={false} />
      <Navbar /> 
      <Routes>
        <Route path="/registerUser" element={<Signup />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/profile" element={ <Profile /> } />
        <Route path="/" element={isAuthenticated ? <Home /> :<Navigate to="/registerUser"/>} /> 
        <Route path="/setting" element={<Setting />} />     
      </Routes>
    </div>
  )
}

export default App
