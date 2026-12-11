import React from 'react'
import { useState } from 'react'
import axios  from 'axios'
import { useAuth } from '../hooks/useAuth'
import {Link, useNavigate} from 'react-router-dom'

const Register = () => {

  const {loading, handleregister} = useAuth()
  const navigate = useNavigate()

  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  const submithandler = async (e) => {
    e.preventDefault();
    await handleregister({username, email, password});
    navigate("/")
  }

  if(loading) {
    return (<main><h1
      className='h-screen bg-black text-3xl text-white flex justify-center items-center'
      >Loading......</h1></main>)
  }

  const bubbles = [
    { left: "10%" },
    {
      left: "20%",
      width: "80px",
      height: "80px",
      animationDelay: "2s",
      animationDuration: "17s",
    },
    {
      left: "25%",
      animationDelay: "4s",
    },
    {
      left: "40%",
      width: "60px",
      height: "60px",
      animationDuration: "22s",
      backgroundColor: "rgba(255, 255, 255, 0.25)",
    },
    {
      left: "70%",
    },
    {
      left: "80%",
      width: "120px",
      height: "120px",
      animationDelay: "3s",
      backgroundColor: "rgba(255, 255, 255, 0.2)",
    },
    {
      left: "32%",
      width: "160px",
      height: "160px",
      animationDelay: "7s",
    },
    {
      left: "55%",
      width: "20px",
      height: "20px",
      animationDelay: "15s",
      animationDuration: "40s",
    },
    {
      left: "25%",
      width: "10px",
      height: "10px",
      animationDelay: "2s",
      animationDuration: "40s",
      backgroundColor: "rgba(255, 255, 255, 0.3)",
    },
    {
      left: "90%",
      width: "160px",
      height: "160px",
      animationDelay: "11s",
    },
  ];  
  return (
    <div className="relative  h-screen w-full overflow-hidden bg-linear-to-br from-black to-gray-900">

      {/* Login Container */}
      <div className=" relative z-10 mx-auto h-100 max-w-150 px-5 py-20 text-center">
        {/* <h1 className='bg-black h-15 w-15 text-white border-orange-900' ><i class="fa-regular fa-user"></i></h1> */}
        <h1 className="text-[90px] font-serif  font-medium text-white transition-all duration-1000 ease-in">
          Welcome
        </h1>

        <form >

          {/* Username */}
          <input

            onChange={(e) => {
              setusername(e.target.value)
            }}

            type="text"
            placeholder="Username"
            className="
              mx-auto mb-2.5 block
              w-90
              rounded-[3px]
              border border-white/40
              bg-white/20
              px-3.75 py-2.5
              text-center text-[18px]
              font-light text-white
              outline-none
              transition-all duration-300
              placeholder:font-light
              placeholder:text-white
              hover:bg-white/40
              focus:w-75
              focus:bg-white
              focus:text-[#53e3a6]
              focus:placeholder:text-[#53e3a6]
            "
          />

          <input

            onChange={(e) => {
              setemail(e.target.value)
            }}

            type="text"
            placeholder="Email"
            className="
              mx-auto mb-2.5 block
              w-90
              rounded-[3px]
              border border-white/40
              bg-white/20
              px-3.75 py-2.5
              text-center text-[18px]
              font-light text-white
              outline-none
              transition-all duration-300
              placeholder:font-light
              placeholder:text-white
              hover:bg-white/40
              focus:w-75
              focus:bg-white
              focus:text-[#53e3a6]
              focus:placeholder:text-[#53e3a6]
            "
          />

          {/* Password */}
          <input

            onChange={(e) => {
              setpassword(e.target.value)
            }}

            type="password"
            placeholder="Password"
            className="
              mx-auto mb-2.5 block
              w-90
              rounded-[3px]
              border border-white/40
              bg-white/20
              px-3.75 py-2.5
              text-center text-[18px]
              font-light text-white
              outline-none
              transition-all duration-300
              placeholder:font-light
              placeholder:text-white
              hover:bg-white/40
              focus:w-75
              focus:bg-white
              focus:text-[#53e3a6]
              focus:placeholder:text-[#53e3a6]
            "
          />

          {/* Login Button */}
          <button
            onClick={(e) => {
              submithandler(e);
            }}

            type="submit"
            id="login-button"
            className="
              active:scale-95
              mx-auto mb-2.5 block
              w-90
              cursor-pointer
              rounded-[3px]
              border-0
              bg-[#cacaca]
              px-3.75 py-2.5
              text-[18px]
              font-light
              text-gray-500
              outline-none
              transition-all duration-300
              hover:bg-black/40
            "
          >
            Register
          </button>

        </form>
        <Link to="/login" className="text-white hover:text-gray-300">
          Already have an account? <span className="text-[#53e3a6] ">Login</span>
        </Link>
      </div>

      {/* Background Bubbles */}
      <ul className="absolute left-0 top-0 z-0 h-full w-full">
        {bubbles.map((bubble, index) => (
          <li
            key={index}
            className="
              absolute
              -bottom-40
              block
              list-none
              animate-square
              bg-white/15
              transition-none
              ease-linear
            "
            style={{
              left: bubble.left,
              width: bubble.width || "40px",
              height: bubble.height || "40px",
              animationDelay: bubble.animationDelay || "0s",
              animationDuration: bubble.animationDuration || "25s",
              backgroundColor:
                bubble.backgroundColor || "rgba(255, 255, 255, 0.15)",
            }}
          />
        ))}
      </ul>
    </div>
  );
}

export default Register