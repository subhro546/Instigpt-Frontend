import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './style/index.css'
import Layout from './Layout.jsx'
import App from './App.jsx'
import Login from './pages/Login.jsx'
import Projects from './pages/Projects.jsx'
import Professors from './pages/Professors.jsx'
import Internships from './pages/Internships.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<Login />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/professors" element={<Professors />} />
          <Route path="/internships" element={<Internships />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
