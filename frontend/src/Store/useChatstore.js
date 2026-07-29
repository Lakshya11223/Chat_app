import {create} from "zustand"
import {toast} from "react-hot-toast"
import {useAuthstore} from "./useAuthstore"

export const useChatstore = create((set,get)=>({
    message:[],
    users:[],
    isUserloading:false,
    isMsgloading:false,
    selecteduser:null,
    onlineUsers:[],
    setSelecteduser:(user)=>{
        set({selecteduser:user})
    },

    getUser:async()=>{
        set({isUserloading:true})
        try {
        const res=await fetch('http://localhost:3000/api/v1/user/all',{
        method:"GET",
        headers:{
            "Content-Type":"application/json",
        },
        credentials:"include",
        })
        if(!res.ok){
            toast.message("User are not fetched from server")
            throw new Error("Erroe in getuser");
        }
        const data = await res.json();
        set({isUserloading:false,users:data})

        } catch (error) {
            set({isUserloading:false})
            toast.error("error in getuser [server error]")
            throw new Error("Erroe in getuser",error);
        }
       },

    getMessage:async(id)=>{
        set({isMsgloading:true})
        try {
        const res=await fetch(`http://localhost:3000/api/v1/messages/${id}`,{
        method:"GET",
        headers:{
            "Content-Type":"application/json",
        },
        credentials:"include",
       
        })
        if(!res.ok){
            toast.message("User are not fetched from server")
            throw new Error("Erroe in getuser");
        }
        const data = await res.json();
        set({isMsgloading:false,message:data})

        } catch (error) {
            set({isMsgloading:fasle})
            toast.error("error in getuser [server error]")
            throw new Error("Erroe in getuser",error);
        }
       },
    sendMessage:async(msg)=>{
        const {selecteduser,message} = get();
        try {
            const res = await fetch(`http://localhost:3000/api/v1/messages/send/${selecteduser._id}`,{
                method:"POST",
                credentials:"include",
                headers:{
                    "Content-Type":"application/json",
                },
                body:JSON.stringify(msg)
            })
            if(!res.ok){
                toast.error("Error in sending data from frontebnd")
                throw new Error("Something went wrong in sendMessage")
            }
            const data  =await res.json();
        
            set({message:[...message,data]});

        } catch (error) {
             toast.error("Error in sending data from frontebnd")
             throw new Error("Something went wrong in sendMessage",error)
        }
    },
    // fully seen code
    subscribeTomsg:()=>{
    const {selecteduser}=get();
    if(!selecteduser) return;

    const socket = useAuthstore.getState().socket;

     socket.on("newMessage", (newMessage) => {
      const isMessageSentFromSelectedUser = newMessage.senderId === selecteduser._id;
      if (!isMessageSentFromSelectedUser) return;

      set({
        message: [...get().message, newMessage],
      });
    });
    },
    unsubscribeFromMessages: () => {
    const socket = useAuthstore.getState().socket;
    socket.off("newMessage");
  },
}))
// export default useChatstore