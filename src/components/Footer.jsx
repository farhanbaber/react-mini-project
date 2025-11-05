import React from 'react'

const Footer = () => {
  return (
    <div className='bg-pink-200 text-white py-4'>
      <div className='container mx-auto text-center text-black'>
        <p>&copy; {new Date().getFullYear()} STH. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
