import React from 'react';
import { Menu, Search, User, ShoppingBag } from 'lucide-react';
import { useStore } from '../store';
import { Link } from 'react-router-dom';

export default function Header() {
  const { toggleSidebar, toggleCart, cart } = useStore();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 z-40 flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center flex-1">
        <button onClick={() => toggleSidebar(true)} className="p-2 -ml-2 text-gray-800 hover:text-black">
          <Menu className="w-6 h-6 stroke-[1.5]" />
        </button>
      </div>
      
      <div className="flex-1 flex justify-center">
        <Link to="/" className="text-2xl font-playfair font-semibold tracking-wider text-black">
          Jde
        </Link>
      </div>
      
      <div className="flex flex-1 items-center justify-end space-x-4 md:space-x-6">
        <button className="text-gray-800 hover:text-black">
          <Search className="w-5 h-5 stroke-[1.5]" />
        </button>
        <Link to="/login" className="text-gray-800 hover:text-black hidden sm:block">
          <User className="w-5 h-5 stroke-[1.5]" />
        </Link>
        <button onClick={() => toggleCart(true)} className="text-gray-800 hover:text-black relative">
          <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
          {cartItemCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
