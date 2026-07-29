import React from 'react'
import Theme from "../Constant/index.js"
import {useThemestore} from "../Store/useThemestore.js"
import {Send } from "lucide-react"
 
export function Setting() {
  const {theme,settheme} = useThemestore();
  return (
    <div className='flex flex-col items-center min-h-screen  gap-10 pb-30'>
      <div className='w-150'>
        <div className='flex flex-col items-center pb-15'>
            <h1 className='text-3xl font-medium opacity-90'>Themes</h1>
            <p  className='opacity-90'>Select a Theme for Your chat</p>
        </div>

        <div className='grid grid-cols-3 gap-2'>
          {Theme.map((t)=>(
            <button 
            key={t}
            className='flex flex-col gap-6 p-1 rounded-md  cursor-pointer hover:opacity-90'
            onClick={()=>settheme(t)}
            >
              
            <div className=''>
              <p>{t}</p>
              <div className='flex gap-2 pt-2'>
                <div className='rounded bg-primary w-10 '>P</div>
                <div className='rounded bg-secondary w-10 '>S</div>
                <div className='rounded bg-accent w-10 '>A</div>
                <div className='rounded bg-neutral-300 w-10 '>B</div>
              </div>
            </div>
           </button>
          ))}
        </div>
        </div>
          
          <div className='w-150 flex justify-center p-10 bg-gray-400'>

          <div className='w-102 gap-0.5 flex flex-col justify-center items-center rounded-md bg-base-100'>
         {/* Username */}
             <div className="px-4 w-100 py-3 border-b border-base-300 bg-base-300">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-content font-medium">
                      L
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Lakshya</h3>
                      <p className="text-xs text-base-content/70">Online</p>
                    </div>
                  </div>
                </div>

              {/* chat mssg */}
              <div className='rounded-md flex flex-col gap-3 w-100 h-60'>
                <div className='flex justify-start'>
                   <div className='w-auto max-w-[70%] flex flex-col rounded-md p-2 bg-accent mt-4'> 
                    <h1>Hey whatsapp!</h1>
                    <h3 className='opacity-70 text-sm'>10:01</h3>
                  </div>
                </div>
                  <div className='flex justify-end'>
                    <div className='w-auto max-w-[70%]  rounded-md p-2 bg-secondary'>  
                    <h1>I am good how you are</h1>
                    <h3 className='opacity-70 text-sm'>12:03</h3>
                  </div>
                  </div>
                </div>

            {/* Textbar */}
                <div className='flex gap-3 w-100 pb-2'>
                  <div className=' w-90 '>
                      <p className='opacity-70 p-2 border-2 rounded-2xl'>Type something here!</p>
                  </div>
                  <div className='flex justify-center items-center p-1 pl-3 pr-3 rounded-md bg-secondary'><Send /></div>
                </div>
          </div>
          </div>
     </div> 
 
  )
}

