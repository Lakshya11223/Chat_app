import User from "../models/message.models.js";
import Message from "../models/message.models.js";
import cloudinary from "../utils/cloudinary.config.js"
import { getsocketid ,io} from "../utils/socket.js";


const getuserforsidebar = async(req,res) =>{
    try {
        const loggedinuserid = req.user?._id;
        // console.log("Type of req.user._id:", typeof loggedinuserid);
        // const totalCount = await User.countDocuments();
        // console.log("→ Total users in collection:", totalCount);
        
        const otheruser = await User.find({_id : {$ne:loggedinuserid}}).select("-password");
    
      
        res.status(200).json(otheruser);

    } catch (error) {
        console.error("Error in getUsersForSidebar: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
}

const getmessage = async (req,res)=>{
   const myid = req.user._id;
   const {id:friend_id} = req.params;
   try{
        const message =await Message.find(
            {
                $or:[
                   {senderId:myid,receiverId:friend_id},
                   {senderId:friend_id,receiverId:myid}
                ]
            }
        ).sort({ createdAt: 1 });    
       // console.log(message);
        console.log("Messages between", myid, "and", friend_id, ":", message);
        res.status(200).json(message)
    }
    catch(error){
        console.log("Error in getMessages controller: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }

}
const sendmessage = async (req,res) =>{
    const {text,image} = req.body
    const senderId = req.user._id;
    const {id:friend_id} = req.params
    try{
        
        
        if(!image && !text.trim()){
         return;
        }
        let imageurl=null;
        if(image){
             const newimageurl = await cloudinary.uploader.upload(image);
             imageurl = newimageurl.secure_url
        }

       
        const newmessage = await Message.create({
           senderId:senderId,
           receiverId:friend_id,
           text,
           image:imageurl
        });

        await newmessage.save();
       // console.log("new Message",newmessage);
       
       const recieversocketid = getsocketid(friend_id)
       if(recieversocketid){
        io.to(recieversocketid).emit("newMessage",newmessage);
       }


        res.status(200).json({newmessage})


    }catch(error){
        console.log("Error in sendMessage controller: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
    
}

export {getuserforsidebar,getmessage,sendmessage}