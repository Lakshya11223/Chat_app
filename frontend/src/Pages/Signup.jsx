import { useEffect, useState } from 'react'
import {Link} from "react-router-dom"
import {AuthImagePattern} from "../Components/AuthImagePattern.jsx"
import {Mail,MessageSquare,UserRound,Eye,EyeOff,CircleCheckBig} from "lucide-react"
import {useAuthstore} from "../Store/useAuthstore.js"
export function Signup() {
  
  const {register,check,error,isregister} = useAuthstore();
  const [formData,setformData] = useState({fullname:"",email:"",password:""})
  
  const [showPassword,setshowPassword,isAuthenticated,isloading] = useState(false)
 const handleSubmit=async (e)=>{
     e.preventDefault();
     await register(formData);
     await check();
     navigate("/")
 }

 useEffect(()=>{
   if(error){
    console.log("signup error ",error)
   }
 },[error])

  return (
<div className='min-h-screen grid grid-cols-2'>
     <div className='flex flex-col justify-center items-center gap-7'>
        {/* 1 */}
        <div className='flex flex-col items-center gap-2'>
          <MessageSquare className='size-12 '/>
          <h1>Get Started with your free account</h1>
        </div>
        {/* 2 */}
        <div className='flex flex-col gap-1.5'>
          {isregister && <div className="flex justify-center items-center w-70 rounded bg-green-700 p-2">
             <h1> User is registered</h1>
            </div>}
          <form onSubmit={handleSubmit}>
            <div>
              <label className='label pb-3'>
                <span className=' text-white  opacity-90'>Full Name</span>
              </label>
              <div className='flex flex-row-reverse items-center border-2 white rounded-md '>
              <UserRound  className='size-8 p-1' />
              <input
              type="text"
              
              placeholder='Lakshya'
              className={`p-2 pr-10 focus:outline-none`}
              value={formData.fullname}
              onChange={(e) => setformData({ ...formData, fullname: e.target.value })}
              />
              </div>
            </div>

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
                {isloading ? "Creating your account ..." : "Signup"}
                </button>
              </div>


            </div>
          </form>
        </div>
        {/* {3} */}
        <div>
          <p>If Already have an account then <span className='text-lg text-pink-300'><Link to="/login">Login</Link></span></p>
        </div>
     </div>
      
      <AuthImagePattern/> 
       
</div>
  )
}

export default Signup