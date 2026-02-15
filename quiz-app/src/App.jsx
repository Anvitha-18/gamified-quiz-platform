// import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import {Routes,Route} from 'react-router-dom'
// import { BrowserRouter } from 'react-router-dom';
import './App.css'


function App() {
  

  return (
    <>
    {/* <BrowserRouter> */}
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
    {/* </BrowserRouter> */}
    {/* <Login/>
    <Register/> */}
    </>
  )
}

export default App
