import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MapPage from './pages/Map'
import About from './pages/About'
import Navbar from './components/Navbar'
export default function App(){
  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar />
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/map" element={<MapPage/>} />
          <Route path="/about" element={<About/>} />
        </Routes>
      </main>
    </div>
  )
}
