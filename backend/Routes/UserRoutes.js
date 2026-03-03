import express from "express"
import { getCurrentUser, updateAssistant } from "../Controller/UserController.js"
import authMiddleware from "../middleware/authmiddleware.js";
import upload from "../middleware/Multer.js";

const userRouter = express.Router()

userRouter.get("/current-user",authMiddleware,getCurrentUser);
userRouter.put("/update", authMiddleware,upload.single("assistantImage")  ,updateAssistant);
export default userRouter