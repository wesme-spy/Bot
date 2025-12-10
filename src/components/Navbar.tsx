'use client';

import { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-gray-800">
            Agentify
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-blue-500">
              Home
            </Link>
            <Link href="/agents" className="text-gray-600 hover:text-blue-500">
              Agents
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-500">
              About
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-blue-500">
              Contact
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-blue-500">Login</Link>
            <Link href="/register" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <Link href="/" className="block py-2 text-gray-600 hover:text-blue-500">Home</Link>
            <Link href="/agents" className="block py-2 text-gray-600 hover:text-blue-500">Agents</Link>
            <Link href="/about" className="block py-2 text-gray-600 hover:text-blue-500">About</Link>
            <Link href="/contact" className="block py-2 text-gray-600 hover:text-blue-500">Contact</Link>
            <hr className="my-2"/>
            <Link href="/login" className="block py-2 text-gray-600 hover:text-blue-500">Login</Link>
            <Link href="/register" className="block w-full text-center mt-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
