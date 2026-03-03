import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
const generateToken = async (userId) => {
    try {
        const token =  jwt.sign({userId}, process.env.SECRET_KEY || "TanusreeBasuChoudhury", {expiresIn:"1d"});
        return token;
    } catch (error) {
        console.log(error.message)
        
    }
}

export default generateToken;