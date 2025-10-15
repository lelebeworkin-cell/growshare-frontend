import React from 'react'
import { Link } from 'react-router-dom'
export default function Navbar(){
  return (
    <nav className="bg-white/80 backdrop-blur px-4 py-3 rounded-xl shadow-md flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center text-white font-bold">G</div>
        <div className="font-semibold text-lg">GrowShare</div>
      </div>
      <div className="flex gap-3">
        <Link to="/" className="text-sm">Home</Link>
        <Link to="/map" className="text-sm">Map</Link>
        <Link to="/about" className="text-sm">About</Link>
      </div>
    </nav>
  )
}
