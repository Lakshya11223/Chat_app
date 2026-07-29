import React, { useState,useEffect } from 'react'
import { useAuthstore } from '../Store/useAuthstore'
import {Camera, Mail, User} from "lucide-react"

export function Profile() {
const {check,data,updateProfile,isUpdatingProfile,isAuthenticated,isloggedout} = useAuthstore();
const [selectedImg,setSelectedImg]=useState(null)

useEffect(()=>{
  console.log(data)
  if( isloggedout ){
  setSelectedImg(null)
  data.avatar="";
 }
},[data])



// file handling
const handleImgUpload=(e)=>{
    setSelectedImg(null)
    const file = e.target.files[0];

    if(!file){
      return ;
    }
     const reader = new FileReader();
     reader.readAsDataURL(file)

      reader.onload = async()=>{
      const image = reader.result;
      setSelectedImg(image)
      await updateProfile({profilePic:image});
     }
}

  return (
    <div className='flex flex-col  items-center h-screen w-screen '>
      <div className='w-110'>

        <div className='flex flex-col items-center pb-6'>
          <h1 className='text-5xl'>Profile</h1>
          <h2 className='text-xl'>Your Profile information</h2>
        </div>

        <div className='flex flex-col items-center p-3 '>
        <div className="relative ">
            <img 
              key={data.email}
              src={selectedImg || data.avatar || '/avatar.png'}
              alt="Profile image"
              className={`size-32 rounded-full object-cover bg-white ${isUpdatingProfile?"animate-pulse":""}` } 
            />
            
            <label 
              htmlFor='img-upload' 
              className='absolute bottom-4 right-0 bg-blue-500 p-1 rounded-full cursor-pointer'
            >
              <Camera className='size-5' />
           
            <input
              type="file"
              id="img-upload"
              className="hidden"
              onChange={handleImgUpload}
              disabled={isUpdatingProfile}
            />
            </label>
           
            </div>
             <p className='text-sm opacity-65'>{isUpdatingProfile?"Updating":"Click the camera to change the profile-picture"}</p>
        </div>


        <div className='flex flex-col pt-10'>
          <div className='flex gap-2 w-30 pb-1'> 
            <User className='size-6'/>
            <h1 className='text-md font-medium'>Full Name</h1>
          </div>
       <p className='p-2 bg-base-300 border rounded-md'>{data?.fullname || "User"}</p>
      </div>

      <div className='flex flex-col pt-5'>
          <div className='flex gap-2 w-30 pb-1'> 
            <Mail className='size-6'/>
            <h1 className='text-md font-medium'>email</h1>
          </div>
       <p className='p-2 bg-base-300 border rounded-md'>{data?.email || "Email"}</p>
      </div>


      <div className='pt-5'>
        Status - <span className={`${isAuthenticated?"text-green-400":"text-red-400"}`}>{`${isAuthenticated?"Active":"In-Active"}`}</span>
      </div>
        
         

     </div>
    </div>
  )
}

