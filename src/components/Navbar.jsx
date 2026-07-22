import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import image from '../assets/LOGO.png';
import { navbarBrandName } from '../data/homeData';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Our Products', path: '/products' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-5 z-[100] flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 28, stiffness: 120 }}
        className={`pointer-events-auto flex items-center justify-between gap-2 px-2 py-1.5
          bg-zinc-950/80 backdrop-blur-2xl rounded-2xl border border-white/8
          transition-all duration-500 w-full lg:w-auto
          ${scrolled ? 'shadow-[0_20px_60px_-15px_rgba(0,0,0,1),0_0_0_1px_rgba(255,255,255,0.05)]' : ''}
        `}
      >
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2.5 pl-2 pr-1 shrink-0">
          <div className="w-7 h-7 flex items-center justify-center rounded-lg bg-zinc-900 border border-white/10 overflow-hidden">
            <img src={image} alt="SYSODEAMA" className="w-full h-full object-contain p-0.5" />
          </div>
          <span className="font-extrabold text-white tracking-tight text-sm uppercase">
            {navbarBrandName}<span className="text-blue-500">.</span>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navItems.map((item) => (
            <NavLink key={item.name} to={item.path} className="relative">
              {({ isActive }) => (
                <div className="relative px-4 py-2 text-[11px] font-semibold tracking-widest uppercase transition-colors duration-300">
                  <span className={`relative z-10 transition-colors ${isActive ? 'text-white' : 'text-zinc-500 hover:text-white'}`}>
                    {item.name}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/[0.07] border border-white/10 rounded-xl z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    >
                      <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />
                    </motion.div>
                  )}
                </div>
              )}
            </NavLink>
          ))}

          <div className="w-px h-4 bg-white/10 mx-2" />

          <Link
            to="/contact"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold tracking-widest uppercase rounded-xl shadow-[0_4px_20px_rgba(37,99,235,0.3)] transition-all duration-300 active:scale-95 mr-0.5"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden w-9 h-9 flex flex-col items-center justify-center text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all active:scale-90 mr-1"
          aria-label="Toggle Menu"
        >
          <div className="space-y-1.5 flex flex-col items-center">
            <motion.div animate={isMobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="w-4 h-0.5 bg-current rounded-full origin-center" />
            <motion.div animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }} className="w-4 h-0.5 bg-current rounded-full" />
            <motion.div animate={isMobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="w-4 h-0.5 bg-current rounded-full origin-center" />
          </div>
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-[-1] pointer-events-auto"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ y: -12, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -12, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', duration: 0.35 }}
              className="absolute top-20 left-4 right-4 bg-zinc-950 border border-white/8 rounded-2xl p-2 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {[...navItems, { name: 'Contact', path: '/contact' }].map((item, idx) => (
                <motion.div key={item.name} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.04 }}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center px-5 py-3.5 text-lg font-bold uppercase tracking-tight rounded-xl transition-all
                      ${isActive ? 'text-white bg-blue-600' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`
                    }
                  >
                    {item.name}
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}