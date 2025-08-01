'use client'
import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import Link from "next/link"

export default function NavbarAgent(){
   const [isMenuOpen, setIsMenuOpen] = useState(false);
  
    const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
    };
    return(
            <nav className="bg-white/80 backdrop-blur-md p-4 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img src="/silicon-logo.png" alt="Silicone House and Rental Management Ltd Logo" className="h-16" />
          <span className="text-gray-800 text-xl font-bold">Agent Account</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          <Link href="/landlord/dashboard" className="text-gray-800 hover:text-blue-600 transition duration-300">Home</Link>
          <Link href="/landlord/new-house" className="text-gray-800 hover:text-blue-600 transition duration-300">Add House</Link>
          <Link href="/landlord/bookings" className="text-gray-800 hover:text-blue-600 transition duration-300">Bookings</Link>
          <Link href="/" className="text-gray-800 hover:text-blue-600 transition duration-300">Logout</Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu}
          className="md:hidden text-gray-800 hover:text-blue-600 transition duration-300"
        >
          {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md shadow-lg mt-4 rounded-lg">
          <div className="flex flex-col space-y-4 p-4">
            <Link href="/landlord/dashboard" className="text-gray-800 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-200">Home</Link>
            <Link href="/landlord/new-house" className="text-gray-800 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-200">Add House</Link>
            <Link href="/landlord/bookings" className="text-gray-800 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-200">Bookings</Link>
            <Link href="/" className="text-gray-800 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-200">Logout</Link>
          </div>
        </div>
      )}
    </nav>
    )
}