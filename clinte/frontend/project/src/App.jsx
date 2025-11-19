import { useState } from 'react'
import { Routes , Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import Home from './pages/home.jsx' 
import EmailVerify from './pages/emailVerify.jsx'
import ResetPass from './pages/resetPass.jsx'
import Login from './pages/login.jsx'

import Navbar from './components/navbar.jsx'
import Header from './components/header.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/email-verify' element={<EmailVerify/>} />
        <Route path='/reset-pass' element={<ResetPass/>} />
      </Routes>
      
    </>
  )
}

export default App
