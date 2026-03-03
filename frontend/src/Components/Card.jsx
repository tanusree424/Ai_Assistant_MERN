import React from 'react'
import { useAuth } from '../context/AuthContext'
const Card = ({image}) => {
      const { FrontendImage, setFrontendImage, setBackendImage, selectedImage, setSelectedImage } = useAuth();
  return (
    <div onClick={()=>setSelectedImage(image)} className={`w-[80px] h-[100px] lg:w-[200px] lg:h-[250px] bg-blue border-2 border-[#0000ff] hover:border-4 hover:border-white hover:shadow-blue-950 cursor-pointer overflow-hidden bg-[#030326] rounded-2xl ${selectedImage === image ? 'border-4 border-white' : ''}`}>
      <img src={image} alt="Assistant" className='w-full h-full object-cover' />
    </div>
  )
}

export default Card
