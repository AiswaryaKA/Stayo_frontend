import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-30 text-sm text-gray-500 bg-red-50'>
      <div className='flex flex-wrap justify-between items-start gap-8 pb-6 border-borderColor border-b pt-10'>
        <div>
          <div className='flex justify-start items-center flex-row'>

            <Link to={'/'}>
              <img src={assets.logo} alt="logo" className='h-8 me-2' />
            </Link>
            <Link to={'/'}> <p className=' font-semibold text-xl text-black italic'>Sta<span className='text-2xl text-red-800 italic'>yo</span></p></Link>

          </div>
          <p className='max-w-80 mt-3'>
            Premium property rental platform offering a wide selection of modern apartments, cozy flats, and stylish homes – perfect for every lifestyle and stay.
          </p>
          <div className='flex items-center gap-3 mt-6'>
            <Link to={'#'}><img src={assets.facebook_logo} alt="" className='w-5 h-5' /></Link>
            <Link to={'#'}><img src={assets.instagram_logo} alt="" className='w-5 h-5' /></Link>
            <Link to={'#'}><img src={assets.twitter_logo} alt="" className='w-5 h-5' /></Link>
            <Link to={'#'}><img src={assets.gmail_logo} alt="" className='w-5 h-5' /></Link>
          </div>
        </div>

        <div>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Quick Links</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li><Link t0={'/'}>Home</Link></li>
            <li><Link t0={'/'}>Browse Homes</Link></li>
            <li><Link t0={'/'}>List Your Property</Link></li>
            <li><Link t0={'/'}>About Us</Link></li>

          </ul>
        </div>



        <div>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Resources</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li><Link t0={'/'}>Help Center</Link></li>
            <li><Link t0={'/'}>Terms of Service</Link></li>
            <li><Link t0={'/'}>Privacy Policy</Link></li>
            <li><Link t0={'/'}>Insurance</Link></li>

          </ul>
        </div>
        <div>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Contact</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li>12345 Luxury Stay</li>
            <li>Kochi, CA 90908</li>
            <li>+91 6895 5432</li>
            <li>stayo123@gmail.com</li>

          </ul>
        </div>

      </div>
      <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
        <p>© {new Date().getFullYear()} <a href="https://prebuiltui.com">Stayo ♥</a>. All rights reserved.</p>
        <ul className='flex items-center gap-4'>
          <li><Link to={'#'}>Privacy</Link><span> |</span></li>
          <li><Link to={'#'}>Terms</Link><span> |</span></li>
          <li><Link to={'#'}>Cookies</Link><span> |</span></li>
        </ul>
      </div>


    </div>
  )
}

export default Footer