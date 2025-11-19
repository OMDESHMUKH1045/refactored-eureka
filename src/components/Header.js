
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  return (
    <header className="bg-beige shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-dark-text">
          <Link href="/">Sandhya Gruhudyog</Link>
        </div>
        <nav className="hidden md:flex space-x-6 items-center">
          <Link href="/" className="text-dark-text hover:text-deep-orange transition-colors">Home</Link>
          <Link href="/products" className="text-dark-text hover:text-deep-orange transition-colors">Products</Link>
          <Link href="/about" className="text-dark-text hover:text-deep-orange transition-colors">About</Link>
          <Link href="/contact" className="text-dark-text hover:text-deep-orange transition-colors">Contact</Link>
          <Link href="/cart" className="bg-yellow text-dark-text px-4 py-2 rounded-full hover:bg-deep-orange hover:text-white transition-colors">
            Cart
          </Link>
        </nav>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-dark-text">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-beige z-40 flex flex-col items-center justify-center space-y-8">
          <Link href="/" onClick={toggleMenu} className="text-2xl text-dark-text hover:text-deep-orange transition-colors">Home</Link>
          <Link href="/products" onClick={toggleMenu} className="text-2xl text-dark-text hover:text-deep-orange transition-colors">Products</Link>
          <Link href="/about" onClick={toggleMenu} className="text-2xl text-dark-text hover:text-deep-orange transition-colors">About</Link>
          <Link href="/contact" onClick={toggleMenu} className="text-2xl text-dark-text hover:text-deep-orange transition-colors">Contact</Link>
          <Link href="/cart" onClick={toggleMenu} className="text-2xl bg-yellow text-dark-text px-6 py-3 rounded-full hover:bg-deep-orange hover:text-white transition-colors">
            Cart
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
