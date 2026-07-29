import React from 'react';
import { useEffect, useState } from 'react'
import {Link} from "react-router-dom"
import {AuthImagePattern} from "../Components/AuthImagePattern.jsx"
import {Mail,MessageSquare,Eye,EyeOff} from "lucide-react"
import {useAuthstore} from "../Store/useAuthstore.js"

export function Pagelogin(){
  const [showPassword,setshowPassword] = useState(false);
  
  const [formData,setformData] = useState({email:"",password:""})
  const {check,login,error,isloading,isloggedin,setisloggedin} = useAuthstore()
  const [showMsg,setshowMsg]=useState(false);
  
  const handleSubmit=async (e)=>{
    e.preventDefault();
    await login(formData)
    await check();
    
    }

    if(isloggedin){
      const interval = setInterval(() => {
        setisloggedin(false);
      }, 1500);
    }

  useEffect(()=>{
    if(error){
      console.log("Error in login Pagelogin.jsx",error)
    }
  },[error])


  return (
<div className='min-h-screen grid grid-cols-2'>
     <div className='flex flex-col justify-center items-center gap-7'>
        {/* 1 */}
        <div className='flex flex-col items-center gap-2'>
          <MessageSquare className='size-12 '/>
          <h1 className='text-xl'>Happy to see you again </h1>
        </div>
        {/* 2 */}

        <div className='flex flex-col gap-1.5'>
          {isloggedin &&  <div className='flex justify-center items-center bg-green-700 p-1 rounded-md'><h1>User log-in Sucessfully</h1> </div>}
          <form onSubmit={handleSubmit}>
              <div className='pt-5'>
              <label className='label pb-3'>
              <span className=' text-white  opacity-90'>Email</span>
              </label>
              <div className='flex flex-row-reverse border-2 white items-center rounded-md'>
                <Mail  className='size-8 p-1'/>
                <input
                type="email"
                placeholder='Lakshya@gmial.com'
                className={`p-2 pr-10 focus:outline-none`}
                value={formData.email}
                onChange={(e) => setformData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>


            <div className='pt-5'>
               <label className='label pb-1'>
               <span className=' text-white  opacity-90'>Password</span>
               </label>
              <div className='flex flex-row-reverse border-2 white items-center rounded-md'>
                  <button 
                  type="button"
                  onClick={() => setshowPassword(!showPassword)}
                  >
                  { showPassword ? <EyeOff className='size-8 p-1'/> : <Eye className='size-8 p-1'/>}
                </button>
                <input
                type={showPassword?"text":"password"}
                placeholder='********'
                className={`p-2 pr-10 focus:outline-none`}
                value={formData.password}
                onChange={(e) => setformData({ ...formData, password: e.target.value })}
              />
              </div>

              <div className='flex justify-center items-center pt-8'>
                <button 
                  className='bg-blue-700 w-70 p-2 rounded-md hover:opacity-80 cursor-pointer' 
                  type="submit"
                >
                {isloading ? "Logginin..." : "Login"}
                </button>
              </div>
            </div>
          </form>
      </div>
       <div>
          <p>After Login visit  <span className='text-lg text-pink-300'><Link to="/">Home</Link></span></p>
        </div>
    </div>
      
      <AuthImagePattern/> 
</div>
  );
}
