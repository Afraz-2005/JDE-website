import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../store';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = [
  'ALL PRODUCTS',
  'TEES & POLOS',
  'SWEATSHIRTS',
  'SHIRTING',
  'SWEATERS',
  'PANTS',
  'SWEATPANTS',
  'SHORTS',
  'OUTERWEAR',
  'FOOTWEAR',
  'HEADWEAR',
  'ACCESSORIES',
  'BAGS & LEATHER GOODS'
];

export default function Sidebar() {
  const { isSidebarOpen, toggleSidebar } = useStore();
  const location = useLocation();

  useEffect(() => {
    toggleSidebar(false);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => toggleSidebar(false)}
            className="fixed inset-0 bg-black/40 z-50"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed top-0 left-0 bottom-0 w-[320px] bg-[#2a2a2a] text-white z-50 overflow-y-auto flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <span className="text-sm font-semibold tracking-widest text-white/90">SHOP</span>
              <button onClick={() => toggleSidebar(false)} className="text-white/60 hover:text-white transition-colors">
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>
            
            <nav className="flex-1 px-6 py-8 space-y-6">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={cat === 'ALL PRODUCTS' ? '/' : `/category/${encodeURIComponent(cat)}`}
                  className="block text-xs font-semibold tracking-widest text-white/70 hover:text-white transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </nav>

            <div className="p-6 border-t border-white/10 space-y-8">
              <div>
                <form className="flex border-b border-white/30 pb-2">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="bg-transparent flex-1 text-sm outline-none text-white placeholder:text-white/50"
                  />
                  <button type="submit" className="text-sm font-medium tracking-wide">Subscribe</button>
                </form>
                <p className="text-[10px] text-white/50 mt-2">By providing your email address, you agree to our Privacy Policy.</p>
              </div>

              <div className="space-y-3 text-xs tracking-wide font-medium text-white/80">
                <Link to="#" className="block hover:text-white">Client Services</Link>
                <Link to="#" className="block hover:text-white">Legal & Privacy</Link>
                <Link to="#" className="block hover:text-white">Careers</Link>
                <Link to="#" className="block hover:text-white">Instagram</Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
