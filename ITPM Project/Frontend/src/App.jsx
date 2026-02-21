import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import StudentDashbord from './pages/StudentDashbord'
import SuperAdminDashbord from './pages/SuperAdminDashbord'
import ConsultantDashbord from './pages/ConsultantDashbord'
import CoachDashbord from './pages/CoachDashbord'
import StudentSignUP from './pages/StudentSignUP'

function App() {
  

  return (
    <>
    <Navbar/>
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='signup' element={<StudentSignUP/>}/>
          <Route path='/login' element={<Login />} />
          <Route path='/student' element={<StudentDashbord/>}/>
          <Route path='/superAdmin' element={<SuperAdminDashbord/>}/>
          <Route path='/consultant' element={<ConsultantDashbord/>}/>
          <Route path='/coach' element={<CoachDashbord/>}/>
      </Routes>
    </>
  )
}

export default App
