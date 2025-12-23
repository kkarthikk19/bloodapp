import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Components/Home'
import { Route, Routes } from 'react-router-dom'
import About from './Components/About'
import Login from './Components/Login'
import Signup from './Components/Signup'
import Admin from './Components/Admin'
import Donor from './Components/Donor'
import Receiver from './Components/Receiver'
import Myprofile from './Components/Myprofile'
import Update from './Components/Update'

function App() {
  const [count, setCount] = useState(0)

     return (
     <div>
     <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/admin" element={<Admin/>}/>
          <Route path="/donor" element={<Donor/>}/>
          <Route path="/receiver" element={<Receiver/>}/>
           <Route path="/profile" element={<Myprofile/>}/>
            <Route path="/update" element={<Update/>}/>
        </Routes>
     </div>
     )
  
}

export default App
