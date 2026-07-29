import express from "express"
import dotenv from "dotenv"
import {authroutes} from "./src/routes/auth.routes.js"
import {messageroutes} from "./src/routes/messages.routes.js"
import cors from "cors"
import db from "./src/utils/db.js"
import cookieParser from "cookie-parser"
import User from  "./src/models/user.models.js"
import {io,server,app} from "./src/utils/socket.js"


dotenv.config();

app.use(express.json({limit:'1mb'}));
app.use(cookieParser());
app.use(express.urlencoded({extended:true,limit:'1mb'}))
app.use(cors({
   origin: "http://localhost:5173",  
   methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


const port = process.env.PORT || 3000;


db();
app.use("/api/v1/user",authroutes);
app.use("/api/v1/messages",messageroutes);
app.get("/api/test-users", async (req, res) => {
  const users = await User.find();
  console.log("🧪 Total users found in DB:", users.length);
  res.json(users);
});
 
server.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})