import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
}

export const Navbar: React.FC<NavbarProps> = ({ cart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Cine', path: '/cine' },
    { name: 'Tienda', path: '/tienda' },
    { name: 'Eventos', path: '/eventos' },
    { name: 'Filosofía', path: '/filosofia' },
  ];

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center group">
            <Logo className="w-10 h-10 text-white transition-transform group-hover:scale-105" />
            <span className="ml-3 text-xl font-serif tracking-widest text-white font-bold hidden sm:block">
              SALA-MÍO
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 text-sm uppercase tracking-widest transition-colors duration-300 ${
                    isActive(link.path)
                      ? 'text-white border-b border-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Cart Icon */}
          <div className="hidden md:flex items-center">
             <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                <ShoppingBag size={24} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-black transform translate-x-1/4 -translate-y-1/4 bg-white rounded-full">
                    {totalItems}
                  </span>
                )}
             </button>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-black border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 rounded-md text-base font-medium uppercase tracking-widest text-center ${
                  isActive(link.path) ? 'text-white bg-gray-900' : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-gray-800 pt-4 flex justify-center">
                 <div className="flex items-center text-gray-400">
                    <ShoppingBag size={20} className="mr-2" />
                    <span>Carrito ({totalItems})</span>
                 </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
