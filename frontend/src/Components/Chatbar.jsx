import React, { useState } from 'react'
import {useChatstore} from "../Store/useChatstore.js"
import {useAuthstore} from "../Store/useAuthstore.js"

import {useEffect} from 'react'
function Chatbar() {
 const {selecteduser,getMessage,message,setSelecteduser,subscribeTomsg,unsubscribeFromMessages} = useChatstore();
 const {data} = useAuthstore()

 useEffect(()=>{
     getMessage(selecteduser._id);

     subscribeTomsg();

     return ()=>unsubscribeFromMessages();

 },[selecteduser._id,getMessage,subscribeTomsg,unsubscribeFromMessages]);

  return (
    <div className='overflow-y-auto'>
    <div className='w-[95%] h-131 '>
        <div className='flex flex-col'>
            {
                message.map((m)=>(
                  <>
                    {console.log("Sender ID:", m.senderId, "My ID:", data._id)}
                  <div
                  key={m._id}
                     className={`flex w-full p-2 rounded-md ${m.senderId===data._id?" justify-end":"justify-start"}`}
                     >
                        <div className={`flex flex-col w-auto p-2 rounded-md ${m.senderId===data._id?"bg-primary/70":"bg-accent/60"}`}>
                        {m.image?
                        <div className='w-fit relative rounded-md overflow-hidden'>
                        <img src={m.image} className='object-cover max-h-40 px-2 py-3'/></div>
                        :""
                        }
                        <h1>{m.text}</h1>

                        <p className='opacity-80 text-sm'>{new Date(m.createdAt).toLocaleTimeString([],{
                            hour:'2-digit',
                            minute:'2-digit',
                            hour12:false,
                        })}</p>
                        </div>
                     </div>
                      </>

                    ))
            }
           </div> 
    </div>
    </div>
  )
}

export default Chatbar