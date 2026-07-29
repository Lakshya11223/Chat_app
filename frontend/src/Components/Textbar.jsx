import React, { useRef, useState } from 'react'
import {Send,Image,X} from 'lucide-react'
import { useChatstore } from '../Store/useChatstore';
import { useAuthstore } from '../Store/useAuthstore';
function Textbar() {
const {selecteduser,getMessage,sendMessage,message,setSelecteduser} = useChatstore();
const {data} = useAuthstore();

const [text,settext] =  useState("")
const [image,setimage] = useState(null)
const imageref = useRef(null)

const selectImage=(e)=>{
  const file = e.target.files[0];
  if(!file) return;

  const reader = new FileReader();

  reader.readAsDataURL(file);
  reader.onload =async ()=>{
    imageref.current = reader.result;
    setimage(imageref.current)
 }
}
const sendthedata=async(e)=>{
  e.preventDefault();
  setimage(null)
  if(!imageref.current && !text.trim()){
    return;
  }  

  try {
    await sendMessage({
      text:text.trim(),
      image:imageref.current || null,
      senderId:data._id
    })
    getMessage(selecteduser._id);
    settext("")
    imageref.current.value="";
    setimage(null)

  } catch (error) {
    console.log("Failed to send message",error)
  }
  
}
 return (
    <div>
      <div className='gap-1 w-full pb-1 '>

        {image && 
        <div className='w-fit relative rounded-md overflow-hidden bg-neutral-200'>
          <img src={image} className='object-cover max-h-33 px-2 py-3'/>
          <button className=' absolute bottom-28 right-fit bg-error cursor-pointer rounded-full ' onClick={()=>setimage(null)}><X className='size-5'/></button>
        </div>
        }

        <form onSubmit={sendthedata} action="" className='flex gap-2'>
        
          <input
            className=' px-2 border-2 rounded-md w-[93%] '
            placeholder='Type somethng Here!'
            value={text}
            onChange={(e)=>settext(e.target.value)}
          />
          <label htmlFor='img-txt'
          className='p-1 '
          >
           <Image className='size-10 cursor-pointer hover:opacity-50'/>
            <input
            type="file"
            className='hidden'
            id='img-txt'
            accept="image/*"
            onChange={selectImage}
           />
           </label>
          <button type='submit'>
            <Send className='size-10 rounded-md hover:opacity-50 cursor-pointer bg-secondary p-2'/>
          </button>
          </form>

          </div>
          </div>
  )
}

export default Textbar