import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gray-800 overflow-hidden">
  {/* Background Image */}
  <img
    src="/hero-pic.png"
    alt="Hero"
    className="absolute inset-0 w-full h-full object-cover opacity-90"
  />

  {/* Overlay (for slight dark shade if you want contrast) */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Text Content */}
  <div className="relative z-10 flex flex-col items-center text-center text-white px-4">
    <h2 className="text-6xl font-bold mb-4 text-pink-200 drop-shadow-lg">
     || Welcome to STH ||
    </h2>
    <p className="text-lg max-w-xl mb-6 drop-shadow-md">
      A clean, professional React application with routing and shared state management.
    </p>

    <div className="flex space-x-4">
      <Link to="/product">
        <button className="mt-4 px-6 py-2 
  bg-white/20 
  text-white 
  rounded-xl 
  backdrop-blur-md 
  hover:bg-white/30 
  transition-all 
  duration-300 
  border border-white/30">
          View Product
        </button>
      </Link>
      <Link to="/profile">
        <button className="mt-4 px-6 py-2 
  bg-white/20 
  text-white 
  rounded-xl 
  backdrop-blur-md 
  hover:bg-white/30 
  transition-all 
  duration-300 
  border border-white/30">
          View Profile
        </button>
      </Link>
    </div>
  </div>
</div>

  )
}

export default Home;
