import {Router} from "express"
import {getuserforsidebar,getmessage,sendmessage} from "../controllers/message.controller.js"
import {protectroute} from "../middilewear/protectroute.middilewear.js"
const router = Router();


router.route("/:id").get(protectroute,getmessage)
router.route("/send/:id").post(protectroute,sendmessage)
export const messageroutes= router;