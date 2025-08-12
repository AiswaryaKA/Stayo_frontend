import React from 'react'
import Hero from '../components/Hero'
import PopularHomes from '../components/PopularHomes'
import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'

function Home() {
  return (
    <div>
      <Hero/>
      <PopularHomes/>
      <Banner/>
      <Testimonial/>
    </div>
  )
}

export default Home