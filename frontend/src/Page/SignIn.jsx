import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import bg from "../assets/Ai_Assistant_background_image.png"
import { Eye, EyeOff } from 'lucide-react'

const SignIn = () => {

  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(form.email, form.password);
      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div 
      className='w-full h-screen flex justify-center items-center bg-cover bg-center'
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form onSubmit={handleSubmit} className='w-[90%] max-w-[500px] h-[620px] bg-[#00000033] backdrop-blur p-6 shadow-lg shadow-black flex flex-col items-center justify-center gap-5 rounded-xl'>

        <h1 className='text-white text-3xl font-semibold text-center'>
          SignIn to <span className='text-blue-400'>Virtual Assistant</span>
        </h1>

        {/* Name */}
       

        {/* Email */}
        <input
          type="email"
          name='email'
          placeholder='Enter Your Email'
          value={form.email}
          onChange={handleChange}
           className='h-14 text-lg rounded-full w-full px-6 border-2 border-white text-gray-200 bg-transparent placeholder-gray-300 focus:outline-none'
        />

        {/* Password */}
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : "password"}
            placeholder='Enter Your Password'
            name='password'
            value={form.password}
            onChange={handleChange}

            className='h-14 text-lg rounded-full w-full px-6 pr-14 border-2 border-white text-gray-200 bg-transparent placeholder-gray-300 focus:outline-none'
          />
          <div
            className="absolute top-1/2 right-5 transform -translate-y-1/2 cursor-pointer text-white"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </div>
        </div>
        <button className='flex min-w-[150px] h-[60px] text-[20px] mt-[30px] rounded-full cursor-pointer hover:transform-3d justify-center items-center bg-white'>
      {loading ? "Sigining...."  :"Sigin"}
        </button>
        <p className="text-white text-[18px] cursor-pointer" onClick={()=>navigate("/signup")}>
            Don't Have an Account?
            <span className='text-blue-400 mx-2'>Sign Up</span>
        </p>

      </form>
    </div>
  )
}

export default SignIn