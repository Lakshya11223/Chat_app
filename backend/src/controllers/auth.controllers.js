import bcrypt from "bcryptjs";
import User from "../models/user.models.js"
import generateToken from "../utils/token.js"
import cloudinary from "../utils/cloudinary.config.js"
const registerUser =async (req,res) => {
    const {fullname,email,password} = req.body;

    if(fullname.trim().length === 0 || email.trim().length === 0 || password.trim().length === 0){
       return res.status(401).json({message: "All Field are requaired"});
    }

    try {
        const Isuser =await User.findOne({email});
        if(Isuser){
           return res.status(401).json({message: "User is already present"});
        }

        const user = await User.create({
        fullname,
        email,
        password,
       
        });

        const token = generateToken(user._id,res);
        console.log("Token-> ",token);
        await user.save(user);

        console.log("User registered successfully");
         console.log(user);
       return res.status(200)
        .json({
            message:"User is registered",
            _id:user._id,
            fullname:user.fullname,
            email:user.email,
            avatar:user.avatar,
        })

} catch (error) {
        console.log("---------- Error in register-user----------" , error);

        res.status(400)
        .json({message:"User is not registerd"})
    }
}

const login = async (req,res) =>{
    const {email,password} = req.body

    if( email.trim().length === 0 || password.trim().length === 0){
       return res.status(401).json({message: "All Field are requaired"});
    }

    try {
        const user =await User.findOne({email});

        if(!user){
          return  res.status(401).json({message: "User is not registered"});
        }
        const ispasswordcorrect = bcrypt.compare(password,user.password);
        if(!ispasswordcorrect){
            res.status(400).jaon({message:"password is invalied"});
        }

        const token = generateToken(user._id,res);
        console.log("Token-> ",token);
        console.log("User login successfully");
        console.log(user)
       return res.status(200)
        .json(
            {
            message:"You have logged in",
            id:user._id,
            fullname:user.fullname,
            email:user.email,
            avatar:user.avatar,
        });
        } 
        catch (error) {
            console.log("--------Error in login--------",error);
            res.status(400).json({message:"You are not logged in , internal server error"})
        }
}

const logout = async (req,res)=>{
    try {
        res.cookie("jwt","",{maxAge:0});
        console.log("Logout successfully")
        return res.status(200).json({message:"You are successfully logged out"})
    } catch (error) {
        console.log("--------Error in log out ----------",error);
        res.status(400).json({message:"You are not logged in"});
    }
}
// new for me also
const update_profile =async (req,res)=>{

    const {profilePic} = req.body
    const userId = req.user._id
     
    if(!profilePic){
       return res.status(400).json({message:"Profile picture is not found"});
    }
    try{
        const uploadResult = await cloudinary.uploader
        .upload( profilePic,{public_id: 'user',});
       
        if(!uploadResult && !uploadResult.secure_url){
            console.log("error in cloudinary ")
        }

        // console.log(uploadResult);

        const user =await User.findById(userId);

        if(!user){
        return res.status(400).json({message:"In profile user not found"});
        }

        user.avatar = uploadResult.secure_url;
        await user.save();
        console.log("profile updated");
        return res.status(200).json({
        message: "Profile picture updated successfully",
           fullname:user.fullname,
           email:user.email, 
           avatar: user.avatar,
        })
    }
    catch(err){
        console.log("Error in updateprofile-------------",err);
        res.status(400).json({message:"Your profile pic  is not updated ,internal server error"})
    }

}
const check_auth = async(req,res)=>{
    try{
     return res.status(200).json(req.user);
    }
    catch(err){
    res.status(400).json({message:"User is not authenticated",err})
    }
}
const getUSer=async(req,res)=>{
    try {
        const loggedinuserid = req.user._id;
        // console.log("Type of req.user._id:", typeof loggedinuserid);
        // const totalCount = await User.countDocuments();
        // console.log("→ Total users in collection:", totalCount);
        
        const otheruser = await User.find({_id : {$ne:loggedinuserid}}).select("-password");
    
       // console.log("users-",otheruser)
        res.status(200).json(otheruser);

    } catch (error) {
        console.error("Error in getUsersForSidebar: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
}

export {registerUser,login,logout,update_profile,check_auth,getUSer}