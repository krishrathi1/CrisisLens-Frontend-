import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import StatisticsPage from './pages/StatisticsPage'
import Configurations from './pages/Configuration'
import DisasterReport from './pages/DisasterReport'

import Login from './pages/Login'
import Signup from './pages/Signup'
import { useDataInitializer } from './hooks/useDataInitializer'

const App = () => {
  // Initialize data on app start/refresh
  useDataInitializer();

  return (
    <div className=''>
      {/* <Navbar/> */}
      <Routes>
        <Route path='/' element={<Dashboard/>} />
        <Route path='/statistics' element={<StatisticsPage/>}/>
        <Route path='/configurations' element={<Configurations/>} />
        <Route path='/disaster/:slug' element={<DisasterReport/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
      </Routes>
    </div>
  )
}

export default App
