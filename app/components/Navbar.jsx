'use client'
import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20 p-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between animate-[fadeIn_0.6s_ease-out_forwards]">
        <Link href='/' className="flex items-center space-x-4">
          <img src="/silicon-logo.png" alt="Silicon House and Rentals Ltd Logo" className="h-12" />
          <span className="text-white text-xl font-bold">Silicon House & Rentals</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="text-white/80 hover:text-white transition duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.1s]">Home</Link>
          <Link href="/houses" className="text-white/80 hover:text-white transition duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.2s]">Vacant Houses</Link>
          <Link href="/comercial-space" className="text-white/80 hover:text-white transition duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.4s]">Commercial Spaces</Link>
          <Link href="/landlord/dashboard" className="text-white/80 hover:text-white transition duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.5s]">Agent Account</Link>
          <Link href="#contact" className="text-white/80 hover:text-white transition duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.6s]">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu}
          className="md:hidden text-white/80 hover:text-white transition duration-300"
        >
          {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/10 backdrop-blur-lg shadow-lg mt-4 rounded-lg border border-white/20 animate-[slideUp_0.6s_ease-out_forwards]">
          <div className="flex flex-col space-y-4 p-4">
            <Link href="/" className="text-white/80 hover:text-white transition duration-300 py-2 border-b border-white/20">Home</Link>
            <Link href="/houses" className="text-white/80 hover:text-white transition duration-300 py-2 border-b border-white/20">Vacant Houses</Link>
            <Link href="/comercial-space" className="text-white/80 hover:text-white transition duration-300 py-2 border-b border-white/20">Commercial Spaces</Link>
            <Link href="/landlord/dashboard" className="text-white/80 hover:text-white transition duration-300 py-2 border-b border-white/20">Agent Account</Link>
            <Link href="#contact" className="text-white/80 hover:text-white transition duration-300 py-2">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;