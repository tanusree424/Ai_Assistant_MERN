import React,{useState} from 'react'
import { useAuth } from '../context/AuthContext'
import { FaArrowLeft } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
const Customize2 = () => {
    const {user , FrontendImage, setFrontendImage, BackendImage, setBackendImage , selectedImage, setSelectedImage}= useAuth();
    const navigate = useNavigate();
    const [AssistantName, setAssistantName] = useState(user?.AssistantName ||"")
    const updateUser = async () => {
      try {
        const formData = new FormData()
        formData.append("AssistantName", AssistantName);
        if (BackendImage) {
          formData.append("AssistantImage", BackendImage )
        }
        else
        {
          formData.append("AssistantImage", selectedImage)
        }
        const response = await api.put("/user/update",formData ,{
          withCredentials:true
        });
        console.log(response.data)

      }catch(error)
      {
        console.log(error?.response?.data?.message || error?.message)
      }
    }
  return (
    <div className='w-full flex flex-col justify-center items-center min-h-screen bg-gradient-to-t from-[black] to-[#030353]'>
        <h1 className="text-center mb-[30px] text-white text-[30px] font-semibold font-sans">
            Enter Your <span className='text-blue-300 '>Assistant Name</span>
        </h1>
         <FaArrowLeft onClick={()=> navigate("/customize")} className='absolute cursor-pointer w-[20px] h-[20px] text-white  top-[30px] left-[30px] ' />
        
        <input type="text" placeholder='e.g. shifra' 
        className="w-full max-w-[600px] bg-transparent 
        outline-none px-[20px] text-gray-100 text-[15px] font-semibold
         placeholder-gray-200 border-white border-2 rounded-full h-[60px]"
         onChange={(e)=> setAssistantName(e.target.value)}
         value={AssistantName}
         />
         {
            AssistantName.length > 0 && (
                <button onClick={updateUser()} className='min-w-[300px] h-[60px] flex items-center justify-center font-semibold  bg-white text-[20px] my-[20px] p-3 rounded-full '>
                Finally Create Your Asisstant
                </button>
            )
         }
      
    </div>
  )
}

export default Customize2
