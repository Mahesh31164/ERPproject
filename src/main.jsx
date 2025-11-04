import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route, Router} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Login from './Login.jsx'
import Dashbord from './dashbord.jsx'
import './Dashbord.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}></Route>
        <Route path="/dashboard" element={<Dashbord/>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
