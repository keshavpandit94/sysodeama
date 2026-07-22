import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import image from '../assets/LOGO.png';
import { navbarBrandName } from '../data/homeData';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Our Products', path: '/ourproducts' },
    // { name: 'Pricing', path: '/pricing' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="fixed inset-x-0 top-6 z-[100] flex justify-center px-4 md:px-6 pointer-events-none">
      
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 25, stiffness: 120 }}
        className={`
          group pointer-events-auto flex items-center justify-between gap-2 p-2 
          bg-zinc-950/70 backdrop-blur-xl rounded-full border border-white/10 
          transition-all duration-300 relative overflow-hidden
          ${scrolled ? 'shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9),0_0_20px_rgba(59,130,246,0.15)] bg-black/80' : 'shadow-none'}
          w-full lg:w-auto
        `}
      >
        {/* Animated Gradient Edge Reflection Loop */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

        {/* Logo Branding Layer pointing to assets/logo.png */}
        <NavLink to="/" className="flex items-center gap-3 pl-3 pr-2 shrink-0">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-8 h-8 flex items-center justify-center rounded-xl bg-zinc-900 border border-white/10 overflow-hidden"
          >
            {/* Native <img> implementation loaded directly from assets/logo.png */}
            <img 
              src={image} 
              alt="SYSODEAMA Logo" 
              className="w-full h-full object-contain p-1"
            />
            <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
          </motion.div>
          <span className="font-extrabold text-white tracking-tight text-sm font-sans uppercase">
            {navbarBrandName}<span className="text-blue-500">.</span>
          </span>
        </NavLink>

        {/* Desktop Menu Grid Wrapper */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className="relative"
            >
              {({ isActive }) => (
                <div className="relative px-4 py-2 text-[11px] font-bold tracking-widest uppercase transition-colors duration-300">
                  <span className={`relative z-10 ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
                    {item.name}
                  </span>
                  
                  {/* Sliding Capsule Glow Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-white/[0.06] border border-white/10 rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    >
                      {/* Top Neo-Glow Line */}
                      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_8px_#3b82f6]" />
                    </motion.div>
                  )}
                </div>
              )}
            </NavLink>
          ))}
          
          <div className="w-[1px] h-4 bg-white/10 mx-3" />

          {/* Action CTA Button */}
          <NavLink
            to="/contact"
            className="px-5 py-2 bg-blue-600 hover:bg-white hover:text-black text-white text-[11px] font-black tracking-widest uppercase rounded-full shadow-[0_10px_25px_rgba(37,99,235,0.25)] hover:shadow-[0_10px_25px_rgba(255,255,255,0.12)] transition-all duration-300 active:scale-95 flex items-center gap-2 mr-0.5 shrink-0"
          >
            Transmit
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current"></span>
            </span>
          </NavLink>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center text-white bg-white/5 hover:bg-white/10 rounded-full transition-all active:scale-90 mr-1"
          aria-label="Toggle Menu"
        >
          <div className="space-y-1.5 flex flex-col items-center justify-center">
            <motion.div animate={isMobileMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className="w-4 h-0.5 bg-current rounded-full origin-center" />
            <motion.div animate={isMobileMenuOpen ? { opacity: 0, x: -5 } : { opacity: 1, x: 0 }} className="w-4 h-0.5 bg-current rounded-full origin-center" />
            <motion.div animate={isMobileMenuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className="w-4 h-0.5 bg-current rounded-full origin-center" />
          </div>
        </button>
      </motion.nav>

      {/* Mobile Terminal Panel Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-md z-[-1] pointer-events-auto"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ y: -15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="absolute top-24 left-4 right-4 bg-zinc-950 border border-white/10 rounded-[2rem] p-3 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-1">
                {[...navItems, { name: 'Contact', path: '/contact' }].map((item, idx) => (
                  <motion.div key={item.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.04 }}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `px-6 py-4 flex items-center justify-between text-xl font-bold uppercase tracking-tight rounded-2xl transition-all
                        ${isActive ? 'text-white bg-blue-600' : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/5'}`
                      }
                    >
                      {item.name}
                      <span className="opacity-30 font-mono text-xs tracking-normal">// 0{idx + 1}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>
              <div className="mt-2 p-5 bg-white/[0.02] border border-white/5 rounded-[1.5rem] flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-0.5">Telemetry</p>
                  <p className="text-zinc-200 text-xs font-semibold">Secure Connection Terminated</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/5 bg-zinc-900 flex items-center justify-center">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}