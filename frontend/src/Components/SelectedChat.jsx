import React, { useEffect, useState } from 'react'
import { useChatstore } from '../Store/useChatstore'
import Textbar from './Textbar';
import { X } from 'lucide-react';
import Chatbar from './Chatbar';
function SelectedChat() {
 const {selecteduser,getMessage,sendMessage,message,setSelecteduser} = useChatstore();
 const [text,settext] = useState({mes:""});
 const sendthedata=async()=>{
    await sendMessage();
 }
return (
    <div className='bg-base-200 h-[calc(100vh-2rem)] flex  w-full'>
      <div className='w-full gap-0.5 flex flex-col  rounded-md '>

              {/* User-Navbar */}
              <div className='flex justify-between p-2 items-center bg-base-300 '>
                  <div className='flex'>
                     <div className='rounded-full size-10 flex justify-center items-center bg-primary/80 font-medium '>{selecteduser.fullname?.[0].toUpperCase()}</div>
                     <div className='pl-2'>
                      <h1>{selecteduser.fullname}</h1>
                      <p className='opacity-70 text-sm'>Online</p>
                   </div>
                  
                  </div>
                  <button
                  onClick={()=>setSelecteduser(null)}
                  className='cursor-pointer'>
                  <div>
                    <X  className='opacity-70'/>
                  </div>
                  </button>
              </div>


        

              {/* chat mssg  ->get*/}
                <Chatbar/>

            {/* Textbar ->send*/}
               <Textbar/>
        </div>
      </div>
   
  )
}

export default SelectedChat