import {useState} from 'react'


export const loginuser = () =>{
    const [loading,setloading] = useState(false);
    const [error,seterror] = useState(null);
    const [login,setlogin] = useState(false);
   
    const callforlogin =async (form) =>{
        setloading(true);
        seterror(null)
        setlogin(false)
        try {
            const response = await fetch('http://localhost:3000/api/v1/user/login',{
            method:'POST',
            credentials: "include",//to sve cookie
            headers: {
                    "Content-Type": "application/json", // Crucial for sending JSON data
                },
            body:JSON.stringify(form)
        });
        if(!response.ok){
            setloading(false);
            setlogin(false)
            throw new Error("Something went wrong in taking response from backend login")
        }
        const data = response.json();
        setlogin(true)
        setloading(false);
        
        seterror(null)

        } catch (error) {
            setloading(false)
            setlogin(false)
            seterror("Error in loginuser,from customhook",error)
        }
    }

    return {loading,login,error,callforlogin}
}