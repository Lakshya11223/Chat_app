import mongoose, { mongo, Schema } from "mongoose";
import bcrypt from "bcryptjs"
const userSchemma = new mongoose.Schema({
    email:{
        type:"String",
        unique:true,
        requaired:true,
    },
    fullname:{
        type:"String",
        requaired:true,
    },
    password:{
        type:"String",
        requaired:true,
    },
    avatar:{
        type:"String",
        default:"",
    }
},{timestamps:true})

userSchemma.pre("save",function(next){
    if(this.isModified("password")){
       this.password = bcrypt.hash(this.password,10);
    }
    next();
})

const User = mongoose.model("User",userSchemma);
export default User;