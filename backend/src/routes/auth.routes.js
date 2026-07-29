import {Router} from "express"
import { registerUser,login,logout,update_profile, check_auth,getUSer } from "../controllers/auth.controllers.js";
import {protectroute} from "../middilewear/protectroute.middilewear.js"
const router = Router();

router.route("/registerUser").post(registerUser)
router.route("/login").post(login)
router.route("/logout").post(logout)
//new 
router.route("/profile").put(protectroute,update_profile)
router.route("/check").get(protectroute,check_auth)
router.route("/all").get(protectroute,getUSer)

export const authroutes= router;