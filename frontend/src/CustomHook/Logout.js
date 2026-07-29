import { useState } from "react"

export const uselogout = () =>{
    
    const [islogout,setislogout] = useState(false);

    const callforlogout=async()=>{
        try {
        const res = await fetch('http://localhost:3000/api/v1/user/logout',{
        credentials:'include',
        method:'POST',
        })
        if(!res.ok){
            setislogout(false);
            throw new Error('The user is not logged out server error');
        }
        setislogout(true);
        } 
        catch (error) {
            console.log(error);
            setislogout(false);
            throw new Error('error in Logout.js customhook');
        }


    }
    return {islogout,callforlogout}
}