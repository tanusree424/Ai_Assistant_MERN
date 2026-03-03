import User from "../Models/UserModel.js";
import cloudinaryUpload from "../config/Cloudinary.js";
const getCurrentUser = async (req,res) => {
    try {
        const userId = req.userId
        const user = await User.findById(userId).select("-password")
        if (!user) {
            return res.status(404).json({message:"User not found"})
        }
        console.log(userId)
        return res.status(200).json(user)
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({message:error.message})
    }
}

const updateAssistant = async (req,res) => {
    try {
        const {AssistantName , imageUrl } =req.body;
        let AssistantImage;
        if (req.file) {
            AssistantImage  = await cloudinaryUpload(req.file.path)
        }else
        {
            AssistantImage = imageUrl
        }
        const user =  await User.findById(req.userId,{
            AssistantName, AssistantImage
        } , {new:true}).select("-password")
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message:"UpdateAssistantError "})
    }
}
export {getCurrentUser, updateAssistant};

