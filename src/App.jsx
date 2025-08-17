import React, { useState } from "react"
import Navbar from "./components/Navbar/Navbar"
import {Routes, Route} from 'react-router-dom'
import Home from "./pages/Home/Home"
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder"
import Card from "./pages/Card/Card"
import Footer from "./components/Footer/Footer"
import Login from "./components/Login/Login"


function App() {

  const [showLogin, setShowLogin] = useState(false)


  return (
    <>
    {showLogin ? <Login setShowLogin={setShowLogin} /> : <></>}
    <div className="app">
      <Navbar setShowLogin={setShowLogin} />

      <Routes>
       <Route path='/' element={<Home />} />
       <Route path='/card' element={<Card />} />
       <Route path='/order' element={<PlaceOrder />} />

    </Routes>
    </div>
    <Footer />

    </>
  )
}


export default App
