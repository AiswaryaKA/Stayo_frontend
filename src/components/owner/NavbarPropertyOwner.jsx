import React from 'react'
import { assets, dummyUserData } from '../../assets/assets'
import { Link } from 'react-router-dom'

function NavbarOwner() {

    const user = dummyUserData
  return (
    <div className='flex items-center justify-between px-6 md:px-10 py-4 text-gray-500 border-borderColor relative transition-all'>
        <div className='flex justify-center items-center flex-row'>
       
                            {/* Logo */}
                                   <div className='flex justify-center items-center flex-row'>
                           
                                     <Link to={'/'}>
                                       <img src={assets.logo} alt="logo" className='h-8 me-2' />
                                     </Link>
                                     <Link to={'/'}> <p className=' font-semibold text-xl text-black italic'>Sta<span className='text-2xl text-red-800 italic'>yo</span></p></Link>
                           
                                   </div>
       
                       </div>
                       <p>Welcome , {user.name || "owner"}</p>

    </div>
  )
}

export default NavbarOwner