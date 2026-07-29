import React, { useEffect } from 'react'
import { LogOut, MessageSquare, Settings ,CircleUserRound } from "lucide-react";
import { Link } from "react-router-dom";
import {useAuthstore} from "../Store/useAuthstore.js"

function Navbar() {
  //for custom  hook it is very important you apply use in react otherwise it result in infinite loop
  const {logout,isAuthenticated,check,data} = useAuthstore();
  
  const Logginout=()=>{
    logout();
    check();
  }
  
  return (
    <>
     <header>
        <div className='flex justify-between '>
          <div className='flex justify-center items-center gap-2'>
            <Link to="/">
            <div className='bg-primary/60 rounded-lg p-2'>
              <MessageSquare className='size-8 '/>
            </div>
            </Link>
            <div>
              <h1 className='text-xl font-medium'>Chatty</h1>
            </div>
          </div>


          {/* setting */}

         <div className='flex gap-4'>
          <Link to="/setting">
          <div className='p-1 mt-1'>
            <Settings className='size-7 rounded-md'/> 
          </div>
          </Link>
     
       {isAuthenticated  && <div className='flex gap-4 pt-1'>

        <Link to="/profile" className='cursor-pointer'>
        <div className='mt-1 size-7 rounded-full overflow-hidden border border-gray-200 flex items-center justify-center bg-gray-100'>
          {data?.avatar !== null ? (
             <img src={data?.avatar} className="w-full h-full object-cover" />
              ) : (
             <CircleUserRound className="size-7" />
             )}
        </div></Link>
       
        <div className='p-1 mt-0'>
           <button onClick={()=>{Logginout()}} className='hover:cursor-pointer hover:opacity-70'> 
          <LogOut className='size-7' />
          </button>
          </div>
         
       </div>}
        </div> 


   </div>
     </header>
    
    </>
  )
  }
  

export default Navbar