import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { ShoppingBag, Menu, X, Trash2, CreditCard, CheckCircle } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  clearCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cart, clearCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [purchaseComplete, setPurchaseComplete] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Cine', path: '/cine' },
    { name: 'Tienda', path: '/tienda' },
    { name: 'Eventos', path: '/eventos' },
    { name: 'Filosofía', path: '/filosofia' },
  ];

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const isActive = (path: string) => location.pathname === path;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckingOut(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setPurchaseComplete(true);
      setTimeout(() => {
        clearCart();
        setPurchaseComplete(false);
        setIsCartOpen(false);
      }, 3000);
    }, 2000);
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-40 bg-brand-black/90 backdrop-blur-md border-b border-white/10">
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
               <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-400 hover:text-white transition-colors"
               >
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
                   <button 
                    onClick={() => { setIsOpen(false); setIsCartOpen(true); }}
                    className="flex items-center text-gray-400 hover:text-white"
                   >
                      <ShoppingBag size={20} className="mr-2" />
                      <span>Carrito ({totalItems})</span>
                   </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md bg-brand-dark shadow-2xl flex flex-col h-full border-l border-white/10">
              
              {/* Cart Header */}
              <div className="flex items-center justify-between px-6 py-6 border-b border-white/10 bg-brand-black">
                <h2 className="text-xl font-serif text-white">Tu Cesta</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <ShoppingBag size={48} className="mx-auto text-gray-600 mb-4" />
                    <p className="text-gray-400">Tu cesta está vacía.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="mt-6 text-sm underline text-white hover:text-gray-300"
                    >
                      Seguir explorando
                    </button>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div key={`${item.id}-${index}`} className="flex items-start justify-between bg-white/5 p-4 rounded-lg">
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{item.category}</p>
                        <h3 className="text-white font-medium mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-400">Cant: {item.quantity} x {item.price}€</p>
                      </div>
                      <p className="text-white font-bold">{item.price * item.quantity}€</p>
                    </div>
                  ))
                )}
              </div>

              {/* Checkout Footer */}
              {cart.length > 0 && (
                <div className="border-t border-white/10 bg-brand-black p-6 space-y-4">
                  <div className="flex justify-between items-center text-white text-lg font-bold">
                    <span>Total</span>
                    <span>{totalPrice}€</span>
                  </div>
                  
                  {purchaseComplete ? (
                    <div className="bg-green-900/30 border border-green-800 text-green-400 p-4 rounded text-center flex items-center justify-center animate-pulse">
                      <CheckCircle size={20} className="mr-2" />
                      <span>¡Compra realizada con éxito!</span>
                    </div>
                  ) : (
                    <button
                      onClick={handleCheckout}
                      disabled={isCheckingOut}
                      className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isCheckingOut ? (
                        <>
                          <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin mr-3"></div>
                          Procesando...
                        </>
                      ) : (
                        <>
                          <CreditCard size={18} className="mr-2" />
                          Tramitar Pedido
                        </>
                      )}
                    </button>
                  )}
                  <p className="text-xs text-center text-gray-500">
                    Simulación de compra segura. No se realizarán cargos reales.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};