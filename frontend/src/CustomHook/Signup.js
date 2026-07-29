import { useEffect,useState } from "react"
export const Signupuser = () =>{
    const [Register,setRegister] = useState(false);
    const [loading,setloading] = useState(false);
    const [error,seterror] = useState(null)
    const  sendform =async (form)=>{
        setloading(true);
        seterror(null);
        try {
            const response=await fetch("http://localhost:3000/api/v1/user/registerUser",{
            method:"POST",
            credentials: "include",
            headers: {
                    "Content-Type": "application/json", // Crucial for sending JSON data
                },
            body:JSON.stringify(form)
        })
       
       
        if(!response.ok){
            setloading(false);
            setRegister(false);
            throw new Error("error in signup , we are not getting data back")
        }
        const data = response.json();
        console.log(data);
        setloading(false);
        setRegister(true);

        } catch (error) {
            setloading(false);
            setRegister(false);
            console.log('Errors in Register user',error)
        }
       
    }

    return {Register,loading,error,sendform,setloading};
}