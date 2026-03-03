import mongoose from "mongoose";

const userModel = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type: String,
        min:3,
        required: true

    },
    AssistantName:{
        type:String
    },
    AssistantImage:{
        type:String
    },
    history:[
      {type:String}
    ]


}, {timestamps:true})

const User = mongoose.model("User",userModel)
export default User;