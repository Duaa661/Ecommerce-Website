import React from 'react'
import Home from './pages/Home/Home'
import {BrowserRouter, Routes,Route} from "react-router-dom"
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Shope from './pages/Shopes/Shope'
import CardCard from './pages/CartCard/CardCard'
import Contact from './components/Contacts/contact'
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shope />} />
          <Route path='/cart' element={<CardCard />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
