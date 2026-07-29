import { create } from "zustand";
import {persist} from "zustand/middleware"
import {toast} from "react-hot-toast"
import {io} from "socket.io-client"

const BASE_URL = 'http://localhost:3000'

export const useAuthstore = create(
  persist(
    (set,get) => ({
      isAuthenticated: false,
      error: null,
      islogout: false,
      isloading: false,
      isloggedin: false,
      isregister: false,
      data: null,
      isUpdatingProfile: false,
      socket:null,
      setisloggedin:(value) => set({isloggedin:value}),

check: async () => {
        set({ isloading: true });
        try {
          const response = await fetch("http://localhost:3000/api/v1/user/check", {
            credentials: "include",
          });

          if (!response.ok) {
            throw new Error("User is not authenticated");
          }
          const val =await response.json();
          set({ isAuthenticated: true, isloading: false, data:val});
          
          get().connectSocket();
        } catch (err) {
          set({ isAuthenticated: false, isloading: false });
          set({ error: err.message || "Unknown error" });
        }
      },

login: async (form) => {
        set({ isloading: true });
        set({ isloggedin: false });
        try {
          const response = await fetch("http://localhost:3000/api/v1/user/login", {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
          });

          if (!response.ok) {
            throw new Error("Login failed");
          }
          const val = await response.json();

          set({
            isAuthenticated: true,
            isloading: false,
            isloggedin: true,
            data: {
              id: val._id,
              fullname: val.fullname,
              email: val.email,
            },
            }); 
            get().connectSocket()    
        } catch (err) {
          set({
            isAuthenticated: false,
            isloading: false,
            isloggedin:false,
            error: err.message || "Login error",
          });
        }
      },

register: async (form) => {
        set({ isloading: true, isregister: false });

        try {
          const response = await fetch("http://localhost:3000/api/v1/user/registerUser", {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
          });

          if (!response.ok) {
            throw new Error("Registration failed");
          }

          const val = await response.json();
          console.log("Register response:", val);

          set({
            isAuthenticated: true,
            isloading: false,
            isregister: true,
            data: {
              id: val._id,
              fullname: val.fullname,
              email: val.email,
              avatar: val.avatar || "",
            },
          });

          get().connectSocket();
        } catch (err) {
          set({
            isAuthenticated: false,
            isloading: false,
            isregister: false,
            error: err.message || "Register error",
          });
        }
      },

logout: async () => {
        set({ isloading: true ,islogout:true});
        try {
          const res = await fetch("http://localhost:3000/api/v1/user/logout", {
            credentials: "include",
            method: "POST",
          });

          if (!res.ok) {
            throw new Error("Logout failed");
          }
          toast.success("User logout successfully")
          set({
            islogout: true,
            isAuthenticated: false,
            isloading: false,
            isloggedin: false,
            isregister: false,
          });
          get().disconnectSocket();
        } catch (error) {
          set({
            islogout: false,
            isloading: false,
            error: "Error in logout function",
          });
        }
      },

updateProfile: async (img) => {
        try {
            set({isloading:true,isUpdatingProfile:true});
            const res = await fetch('http://localhost:3000/api/v1/user/profile',{
              method:'PUT',
              headers:{
              "Content-Type": "application/json",
              },
              credentials:"include",
              body:JSON.stringify(img)
            })

            if(!res.ok){
              throw new Error('Error in updating profile')
            }
  
            const val =await res.json();
            console.log("This is profile img",val);

            set({isloading:false,isUpdatingProfile:false,data:{avatar:val.avatar,fullname:val.fullname,email:val.email}})

          
        } catch (error) {
          set({isUpdatingProfile:false})
          console.error("Error in updaing profile catch",error);
        }
      },

connectSocket:()=>{
  if(!get().data || get().socket?.connected) return;
  const socket = io(BASE_URL,{
    query:{
      userId:get().data._id
    }
  })
  socket.connect();
  set({socket:socket});
},
disconnectSocket:()=>{
  if(get().socket?.connected) get().socket.disconnect();
},

    }),
    {
      name: "auth-storage", 
      partialize: (state) => {
      const { socket, ...rest } = state;
      return rest; //
    },
    },
    

  )
);
