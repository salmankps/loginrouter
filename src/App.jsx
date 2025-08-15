import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RegisterPage from './pages/register'
import LoginPage from './pages/login'
import Home from './pages/home'
import { Routes,Route } from 'react-router-dom'


function App() {
  

  return (
    <>
     <Routes>
      <Route path='/' element={<LoginPage/>} />
      <Route path='/register'element={<RegisterPage />} />
      <Route path='/login' element={<LoginPage/>} />
      <Route path= '/home' element={<Home />}/>
        
     </Routes>
    </>
  )
}

export default App
