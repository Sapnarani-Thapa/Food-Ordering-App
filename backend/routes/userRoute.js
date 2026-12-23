import express from "express"
import { loginUser,registerUsr } from "../controller/userController.js"

const userRouter = express.Router()

userRouter.post("/register",registerUsr)
userRouter.post("/login",loginUser)


export default userRouter;