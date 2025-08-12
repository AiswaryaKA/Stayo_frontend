import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { assets, menuLinks } from '../assets/assets'

function Navbar({setShowLogin}) {

  const location = useLocation()
  const [open, setopen] = useState(false)
  const navigate = useNavigate()
  return (
    <>
      <div className='flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600   transition-all bg-red-50 sticky top-0 z-50'>
        {/* Logo */}
        <div className='flex justify-center items-center flex-row'>

          <Link to={'/'}>
            <img src={assets.logo} alt="logo" className='h-8 me-2' />
          </Link>
          <Link to={'/'}> <p className=' font-semibold text-xl text-black italic'>Sta<span className='text-2xl text-red-800 italic'>yo</span></p></Link>

        </div>

        <div className={`max-sm:fixed max-sm:h-60 max-sm:w-full max-sm:top-16 max-sm:border-t text-gray-600 hover:text-gray-700 border-borderColor bg-red-50 right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>
          {menuLinks.map((link, index) => (
            <Link key={index} to={link.path} className="hover:underline hover:text-red-900 hover:decoration-red-800 hover:decoration-1 underline-offset-5 transition-all">{link.name}</Link>
          ))}

          <div className='hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
            <input type="text" className='py-1.5 w-full bg-transparent outline-none placeholder-gray-500' placeholder='Search apartments, flats etc..' />
            <img src="https://www.freeiconspng.com/uploads/search-icon-png-8.png" alt="search" className='h-8' />
          </div>

          <div className='flex max-sm:flex-col items-start sm:items-center gap-6'>
            <button onClick={() => navigate('/property-owner')} className='cursor-pointer'>Dashboard</button>
            <button onClick={() => setShowLogin(true)} className='cursor-pointer px-8 py-2 bg-primary hover:bg-red-950 transition-all text-white rounded-lg'>Login</button>
          </div>
        </div>
        <button className='sm:hidden cursor-pointer' aria-label='Menu' onClick={() => setopen(!open)}>
          <img src={open ? "https://icon-library.com/images/close-icon-png/close-icon-png-2.jpg" : "https://www.pngmart.com/files/23/Menu-Icon-Transparent-PNG.png"} alt="menu" className='h-5' />
        </button>
      </div>
    </>

  )
}

export default Navbar