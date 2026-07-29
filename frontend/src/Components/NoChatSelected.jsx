import { MessageSquare } from 'lucide-react'
import React from 'react'

function NoChatSelected() {

  
  return (
    <div className='bg-base-300 h-[calc(100vh-2rem)] flex justify-center items-center w-full'>
    <div className='flex flex-col items-center'>
      <div className='h-20 w-20'>
        <MessageSquare className='size-12 animate-bounce bg-primary/70 rounded-md p-2 opacity-70'/>
      </div>
      <div>
        <h1 className='text-lg opacity-90 '>No Chat Selected</h1>
        <p  className='opacity-70 text-md'>Select the user from Sidebar</p>
      </div>
   </div>
   </div>
  )
}

export default NoChatSelected