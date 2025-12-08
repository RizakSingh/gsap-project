import { useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from'./pages/Home'
import Projects from'./pages/projects'
import Agency from'./pages/agency'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='text-white'>
      
       
      <Routes >
     <Route path='/' element={<Home/>}/>
     <Route path='/projects' element={<Projects/>}/>
     <Route path='/agency' element={<Agency/>}/>
      </Routes>
    </div>
  )
}

export default App
