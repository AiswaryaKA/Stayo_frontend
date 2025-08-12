import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import PropertyDetails from './pages/PropertyDetails'
import AllProperties from './pages/AllProperties'
import MyBookings from './pages/MyBookings'
import Layout from './pages/property_owner/Layout'
import Dashboard from './pages/property_owner/Dashboard'
import AddProperty from './pages/property_owner/AddProperty'
import ManageProperty from './pages/property_owner/ManageProperty'
import ManageBookings from './pages/property_owner/ManageBookings'
import Auth from './components/Auth'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useState } from 'react'


function App() {

  const [showLogin, setShowLogin] = useState(false)
  const isOwnerPath = useLocation().pathname.startsWith('/property-owner')
  return (
    <>

   {showLogin && <Auth setShowLogin={setShowLogin}/>}
   {!isOwnerPath && <Navbar setShowLogin={setShowLogin}/>}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/property-details/:id' element={<PropertyDetails />} />
        <Route path='/properties' element={<AllProperties />} />
        <Route path='/my-bookings' element={<MyBookings />} />

        <Route path='/property-owner' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='add-property' element={<AddProperty />} />
          <Route path='manage-property' element={<ManageProperty />} />
          <Route path='manage-bookings' element={<ManageBookings />} />
        </Route>

      </Routes>
      {!isOwnerPath && <Footer/>}
    </>
  )
}

export default App
