import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-16 bg-pink-200 text-black flex items-center justify-between px-4 shadow-lg'>
        <h1 className='text-lg font-bold text-black'>STH</h1>
        <nav>
            <ul className='flex space-x-4'>
                <li><Link to="/" className='text-black hover:text-white transition-colors duration-300 text-lg'>Home</Link></li>
                <li><Link to="/product" className='text-black hover:text-white transition-colors duration-300 text-lg'>Product</Link></li>
                <li><Link to="/profile" className='text-black hover:text-white transition-colors duration-300 text-lg'>Profile</Link></li>

            </ul>
        </nav>
    </div>
  )
}

export default Navbar
