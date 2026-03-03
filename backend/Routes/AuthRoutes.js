import express from "express";
import { SignUp , Signin, logout } from "../Controller/AuthController.js";

const authRoute =  express.Router();
authRoute.post("/signup" , SignUp);
authRoute.post("/signin",Signin);
authRoute.get("/signout",logout)
export default authRoute