import User from "../Models/UserModel.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import generateToken from "../config/Token.js";
const SignUp = async (req,res) => {
    try {
        const {name, email ,password } = req.body
        const existingUser = await User.findOne({email: email})
        if (existingUser) {
            return res.status(400).json({
                message:"User Already Exist",
                success: false

            });
        }
        if (password.length < 3) {
            return res.status(400).json({
                message:"Password must be greater than 3 character",
                success:false
            })
        }
        const hashedPassword = await bcrypt.hash(password,10 )
        const createuser = await User.create({
            name : name,
            email: email,
            password: hashedPassword
        });
        return res.status(201).json({
            message:"Signup Successful",
            success:true,
             createuser
        })
    } catch (error) {
        return res.status(500).json({
            message:"Signup Fail",
            error:error.message
        })
    }
}

const Signin = async (req,res) => {
    try {
        const {email,password} = req.body;
        const existinguser = await User.findOne({email:email});
        if (!existinguser) {
            return res.status(404).json({message:"User Not Exist", success:false})
        }
        const userpassword =  existinguser.password
        const user = await bcrypt.compare(password, userpassword);

        if (!user) {
          return res.status(400).json({message:"Incorrect Password", success:false});



        }
        const token= await  generateToken(existinguser._id)
            res.cookie("token",token , {
                httpOnly:true,
                maxAge:7*24*60*60*1000,
                secure:false,
                sameSite:"strict"
            });
            return res.status(200).json({message:"LoggedIn Successful", existinguser, token})
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({message:`Internal Server Error ${error.message}`})
    }
}
const logout = async (req,res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({message:"LoggedOut Successfully"})
    } catch (error) {
        return res.status(500).json({message:"Loggedout Successfully"})
    }
}

export {SignUp, Signin ,logout}