import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// Production asset import handling hashed compilation paths
import logoImg from '../assets/LOGO.png';
import { navbarBrandName, companyTagline } from '../data/homeData';

// Scoped Sub-Component to prevent footer-wide state re-rendering every second
function LiveTimestamp() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="px-4 py-2 rounded-full bg-zinc-900/50 border border-white/5 font-mono text-[10px] tracking-widest text-blue-400">
      TIMESTAMP: {time}
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const fadeInUp = {
    hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  // const structuralLinks = [
  //   { label: 'Network', links: ['Services', 'Infrastructure', 'Stack', 'Nodes'] },
  //   { label: 'Agency', links: ['Philosophy', 'Team', 'Archive', 'Intelligence'] },
  //   { label: 'Support', links: ['Documentation', 'Security', 'Status', 'Contact'] },
  //   { label: 'Legal', links: ['Terms', 'Privacy', 'Encryption', 'Cookies'] }
  // ];

  const socialChannels = [
    { name: 'X', link: 'https://x.com/sysodeama' },
    { name: 'LN', link: 'https://linkedin.com/company/sysodeama' },
    { name: 'TH', link: 'https://www.threads.com/@sysodeama' },
    { name: 'IG', link: 'https://www.instagram.com/sysodeama' }
  ];

  return (
    <footer className="bg-[#020202] text-zinc-500 py-20 px-4 mt-auto border-t border-white/5 relative overflow-hidden antialiased">
      
      {/* Dynamic Background Layout Matrices */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none select-none bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-15%] right-[5%] w-[450px] h-[450px] bg-blue-600 rounded-full filter blur-[140px] pointer-events-none select-none z-0"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* TOP LAYER: BRAND CREDENTIALS */}
        <div className="pb-16 mb-16 border-b border-white/5">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeInUp}
            className="space-y-8"
          >
            <Link to="/" className="inline-block group">
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-900 border border-white/10 overflow-hidden p-1.5">
                  <img src={logoImg} alt="SYSODEAMA Logo" className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent pointer-events-none" />
                </div>
                <span className="text-2xl font-black text-white tracking-tighter uppercase">
                  {navbarBrandName}<span className="text-blue-500">.</span>
                </span>
              </div>
            </Link>
            
            <p className="text-base leading-relaxed text-zinc-400 font-normal max-w-sm">
              {companyTagline}
            </p>

            {/* Social Grid Index */}
            <div className="flex gap-3">
               {socialChannels.map((soc) => (
                 <motion.a 
                    href={soc.link}
                    key={soc.name}
                    whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.08)', borderColor: 'rgba(255, 255, 255, 0.2)', color: '#fff' }}
                    whileTap={{ scale: 0.97 }}
                    className="w-10 h-10 rounded-xl bg-zinc-900/40 border border-white/5 flex items-center justify-center text-[11px] font-mono font-bold text-zinc-500 transition-colors duration-300"
                 >
                    {soc.name}
                 </motion.a>
               ))}
            </div>
          </motion.div>
        </div>

        {/* COMPARTMENTAL LINK MATRIX */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16 relative z-10">
          {structuralLinks.map((col) => (
            <div key={col.label} className="space-y-6">
              <h4 className="text-blue-500 font-bold uppercase tracking-widest text-[10px] font-mono">{col.label}</h4>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link 
                      to={`/${link.toLowerCase().replace(/\s+/g, '')}`} 
                      className="text-sm font-normal text-zinc-400 hover:text-white transition-colors duration-200 flex items-center group/link"
                    >
                      <span className="w-0 group-hover/link:w-3 h-[1px] bg-blue-500 transition-all duration-300 mr-0 group-hover/link:mr-2" />
                      <span className="group-hover/link:translate-x-0.5 transition-transform duration-300">{link}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div> */}

        {/* SYSTEM DATA FOOTNOTE STATUS BAR */}
        <div className="pt-8 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-6 relative z-10">
          <div className="flex flex-wrap justify-center items-center gap-3">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-zinc-900/50 border border-white/5 font-mono text-[10px] tracking-widest text-zinc-400">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
               SYSTEM_CORE: OPERATIONAL
            </div>
            <LiveTimestamp />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[10px] tracking-wider text-zinc-600">
            <span>&copy; {currentYear} {navbarBrandName}</span>
            <span className="opacity-30 hidden sm:inline">|</span>
            <div className="flex items-center gap-1.5">
               <span>ENCRYPTION:</span>
               <span className="text-zinc-400/60">AES_256_GCM</span>
            </div>
            <span className="opacity-30 hidden sm:inline">|</span>
            <span className="text-blue-500/40 font-semibold">REL_2026.07.02</span>
          </div>
        </div>
      </div>
    </footer>
  );
}