import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home.jsx'
import About from './pages/About.jsx';
import Navbar from './components/Navbar.jsx'
import Hairstyle from './pages/HairStyle.jsx';
import Makeup from './pages/MakeUp.jsx';
import SkinCare from './pages/SkinCare.jsx';
import Contact from './pages/Contact.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

const App = () => {
  return (
    <>
    <Navbar/>
    <ScrollToTop/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/hairstyle" element={<Hairstyle />} />
        <Route path="/makeup" element={<Makeup />} />
        <Route path="/skincare" element={<SkinCare />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </>
  )
}

export default App
