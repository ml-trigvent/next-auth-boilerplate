// components/Header.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md z-50 relative">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo or Brand Name */}
        <Link href="/" className="text-2xl font-bold text-gray-800">
          YourBrand
        </Link>

        {/* Desktop Navigation Menu */}
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors duration-300">Home</Link>
          <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors duration-300">About</Link>
          <Link href="/services" className="text-gray-600 hover:text-gray-900 transition-colors duration-300">Services</Link>
          <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors duration-300">Contact</Link>
        </nav>

        {/* Mobile Hamburger Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-gray-50 border-t border-gray-200 z-50 shadow-lg">
          <nav className="flex flex-col space-y-2 py-4 px-4">
            <Link href="/" className="block py-2 text-gray-600 hover:text-gray-900 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/about" className="block py-2 text-gray-600 hover:text-gray-900 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link href="/services" className="block py-2 text-gray-600 hover:text-gray-900 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>Services</Link>
            <Link href="/contact" className="block py-2 text-gray-600 hover:text-gray-900 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
