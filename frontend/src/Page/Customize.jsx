import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../Components/Card'
import image1 from "../assets/Assistant1.png"
import image2 from "../assets/Assistant2.png"
import image3 from "../assets/Assistant3.png"
import image4 from "../assets/Assistant4.png"
import image5 from "../assets/AiAssistant5.png"
import image6 from "../assets/Assistant6.png"
import image7 from "../assets/Ai_Assistant_background_image.png"
import { RiImageAddLine } from "react-icons/ri";
import { useAuth } from '../context/AuthContext'

const Customize = () => {
  const { FrontendImage, setFrontendImage, setBackendImage, selectedImage, setSelectedImage } = useAuth();
  const inputImage = useRef();
  const navigate = useNavigate();
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFrontendImage(url)
      setBackendImage(file)
    }
  }
  return (
    <div className='w-full relative h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col gap-10'>
      <h1 className='text-white text-xl lg:text-4xl font-bold my-[10px]'>
        Customize Your 
        <span className='text-blue-200'>AI Assistant Image </span>
        </h1>
     
      
      <div className='w-[90%] max-w-[900px]  flex justify-center gap-5 flex-wrap'>
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image6} />
        <Card image={image7} />
        <div onClick={() => {
          inputImage.current.click()
          setSelectedImage("input")
        }} className={`w-[80px] h-[100px] lg:w-[200px] 
      lg:h-[250px] bg-blue border-2 border-[#0000ff] hover:border-4 hover:border-white
       hover:shadow-blue-950 cursor-pointer overflow-hidden
        bg-[#030326] rounded-2xl flex justify-center items-center ${selectedImage == "input" ? "border-white shadow-blue-950 cursor-pointer overflow-hidden " : null}`}>
          {
            !FrontendImage ? <RiImageAddLine className='text-white text-4xl' /> : <img src={FrontendImage} alt="Assistant" className='w-full h-full object-cover' />
          }



        </div>
        <input type="file" accept='image/*' hidden ref={inputImage} onChange={handleImage} />
        {selectedImage && (<button onClick={()=> navigate("/customize2")} className='flex min-w-[150px] h-[50px] text-[20px] mt-[20px] rounded-full cursor-pointer hover:transform-3d justify-center items-center bg-white text-black font-bold'>Next</button>
        )}
      </div>

    </div>
  )
}

export default Customize
