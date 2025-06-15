'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Home } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Trainings', href: '#trainings' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Membership', href: '#membership' },
    { name: 'Contact', href: '/contact' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/5' 
          : 'bg-transparent backdrop-blur-sm'
      }`}
    >
      <nav className="container-custom py-6">
        <div className="flex items-center justify-between">
          {/* Logo with red accent and home functionality */}
          <button
            onClick={scrollToTop}
            className={`text-xl font-black tracking-tight transition-colors duration-300 flex items-center gap-2 hover:scale-105 ${
              isScrolled ? 'text-white' : 'text-black'
            }`}
          >
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            GYMNACITY
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            {navItems.map((item) => (
              item.href.startsWith('#') ? (
                <a 
                  key={item.name}
                  href={item.href}
                  className={`text-caption transition-colors duration-300 relative group ${
                    isScrolled ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ) : (
                <Link 
                  key={item.name}
                  href={item.href}
                  className={`text-caption transition-colors duration-300 relative group ${
                    isScrolled ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )
            ))}
          </div>

          {/* Home Button (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className={`p-2 rounded-full transition-all duration-300 ${
                isScrolled 
                  ? 'bg-white/10 text-white hover:bg-white/20' 
                  : 'bg-black/10 text-black hover:bg-black/20'
              }`}
              title="Go to top"
            >
              <Home size={16} />
            </button>
            
            {/* CTA Button with red accent */}
            <button className={`px-6 py-3 font-medium text-sm tracking-wider uppercase transition-all duration-300 relative overflow-hidden group ${
              isScrolled 
                ? 'bg-white text-black hover:bg-gray-100' 
                : 'bg-black text-white hover:bg-gray-800'
            }`}>
              <span className="relative z-10">Join Today</span>
              <div className="absolute top-0 right-0 w-1 h-full bg-red-500 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden transition-colors duration-300 ${
              isScrolled ? 'text-white' : 'text-black'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden mt-8 pb-6 border-t transition-colors duration-300 ${
            isScrolled ? 'border-white/10' : 'border-black/10'
          }`}>
            <div className="flex flex-col space-y-6 mt-6">
              {navItems.map((item) => (
                item.href.startsWith('#') ? (
                  <a 
                    key={item.name}
                    href={item.href}
                    className={`text-caption transition-colors duration-300 ${
                      isScrolled ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link 
                    key={item.name}
                    href={item.href}
                    className={`text-caption transition-colors duration-300 ${
                      isScrolled ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              ))}
              
              {/* Mobile Home Button */}
              <button
                onClick={() => {
                  scrollToTop();
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 text-caption transition-colors duration-300 ${
                  isScrolled ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'
                }`}
              >
                <Home size={16} />
                Home
              </button>
              
              <button className={`w-fit px-6 py-3 font-medium text-sm tracking-wider uppercase transition-all duration-300 ${
                isScrolled 
                  ? 'bg-white text-black hover:bg-gray-100' 
                  : 'bg-black text-white hover:bg-gray-800'
              }`}>
                Join Today
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}