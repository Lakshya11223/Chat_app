import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config();
const db =() =>{
    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("Mongodb is connected")
        console.log("Mongodb name",mongoose.connection.name)
    })
    .catch((err)=>{
        console.log("Error in connecting Mongodb,",err)
    })
}
export default db;
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// dotenv.config();

// const db =() =>{mongoose.connect(process.env.MONGO_URL, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => {
//   console.log("✅ MongoDB Connected");
//   console.log("🔎 Connected to DB name:", mongoose.connection.name);
//   console.log("🌍 Connected using URI:", process.env.MONGO_URL);
// })
// .catch((err) => console.error("❌ MongoDB Error:", err));
// }
// export default db;
