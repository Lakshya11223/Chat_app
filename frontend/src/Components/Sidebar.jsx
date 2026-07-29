import React, { useEffect } from 'react'
import {User, UsersRound}  from 'lucide-react'
import { useChatstore } from '../Store/useChatstore.js'
function Sidebar() {
const {users,setSelecteduser,getUser,isUserloading}  = useChatstore();
console.log(users);

useEffect(()=>{
   getUser();
},[])
if(isUserloading){
  return <div className='anaimate-pulse hover:text-4sm'>Loading...</div>
}

  return (
    <div className='w-[17%] flex flex-col bg-base-100 overflow-y-scroll'>
    <div>
      <div className='flex items-center pt-5'>
          <div className='flex'>
             <UsersRound className='size-6 m-2 rounded '/>
             <div className='m-2'>
             <h1>Contacts</h1>
             <h2 className='text-sm opacity-60 text-info'>Online-0</h2>  {/*----------- */}
             </div>
          </div>
       </div>

      <div>
        <div className='h-[calc(100vh-7rem)] flex flex-col gap-1'>
          {users.map((user)=>(
             
            <button
              onClick={() => setSelecteduser(user)}
              className="w-full px-2 py-3 text-left hover:bg-primary/30 cursor-pointer rounded transition"
              key={user._id}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-white border size-10 overflow-hidden">
                  <img
                    src={user.avatar || './avatar.png'}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h1 className="font-medium">{user.fullname}</h1>
                  <h2 className="text-sm text-info">Online</h2>
                </div>
              </div>
            </button>
              
              )
              )}
        </div>
      </div>
    </div>
    </div>
  )
}

export default Sidebar