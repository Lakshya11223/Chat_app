import jwt from "jsonwebtoken"
import dotenv  from "dotenv"
import User from "../models/user.models.js";
dotenv.config();
export const protectroute = async (req,res,next) =>{
   
 const token = req.cookies.jwt;
   try{
   if(!token){
    console.log("unauthorised------------------");
   return res.status(400).json({message:"User is logged in ,error from protectroute"});
   }

   const decoded =  jwt.verify(token,process.env.JWT_SECRET); // when we are genrating the token we use jwt and also save id into it
  
   if(!decoded){
    return res.status(400).json({message:"You are not authorised"});
   }
   
   const user =await User.findById(decoded.id).select("-password"); // basically decoded conscist what you put inside the jwt we extract id from there

   req.user = user
    next();
}
   catch(err)
   {
    console.log("error from protectroute---------catch---------",err);
    return res.status(400).json({message:"User is unauthenticated to change the profile"});
   }

}