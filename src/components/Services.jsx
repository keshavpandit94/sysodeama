import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { servicesList } from '../data/servicesData';
import { nameOfCompany } from '../data/homeData';

// Interactive 3D Perspective Service Card Component
function ServiceCard({ service, index, fadeInUp }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Translate directional vectors into precise physical angle tilts
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 260, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 260, damping: 22 });

  const handleMouseMove = (e) => {
    // PRODUCTION FIX: Prevent touch-device layout freezing by checking cursor-pointer capability
    if (!cardRef.current || window.matchMedia('(hover: none)').matches) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, margin: "-40px" }}
      variants={fadeInUp}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ y: -8, scale: 1.01, boxShadow: '0 28px 60px rgba(2, 6, 23, 0.35)' }}
      whileTap={{ scale: 0.98 }}
      className="group relative p-6 sm:p-10 md:p-12 bg-zinc-950/40 border border-white/5 rounded-[2rem] sm:rounded-[2.5rem] backdrop-blur-xl transition-all duration-300 hover:border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.28)] perspective-1000 cursor-pointer overflow-hidden"
    >
      {/* Dynamic Background Hover Glow (Desktop Only via CSS) */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-purple-500/0 group-hover:from-blue-500/[0.02] group-hover:to-purple-500/[0.02] transition-all duration-500 pointer-events-none" />

      {/* System Identification Badge */}
      <div className="absolute top-6 right-8 font-mono text-[9px] text-zinc-600 tracking-widest uppercase select-none">
        // {service.id}
      </div>

      {/* Inner layer configuration with separate translateZ depth mapping */}
      <div className="relative z-10 transition-transform duration-300 ease-out" style={{ transform: "translateZ(40px)" }}>
        
        {/* Dynamic Icon Shell */}
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} to-zinc-950 flex items-center justify-center mb-8 border border-white/5 shadow-xl transition-transform duration-300 group-hover:scale-105`}>
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
          </svg>
        </div>

        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-3 tracking-tight uppercase text-white group-hover:text-blue-500 transition-colors duration-300">
          {service.title}
        </h3>
        
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6 font-normal">
          {service.description}
        </p>

        {/* Modular Ecosystem Tags */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {service.tags.map((tag, i) => (
            <span key={i} className="px-2.5 py-1 bg-white/[0.03] border border-white/5 text-[9px] font-mono font-medium uppercase tracking-wider rounded-md text-blue-400">
              {tag}
            </span>
          ))}
        </div>

        {/* Deliverables Matrix */}
        <div className="pt-6 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {service.deliverables.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-200">
              <div className="w-1 h-1 bg-blue-500 rounded-full shadow-[0_0_6px_#3b82f6] shrink-0" />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const containerRef = useRef(null);
  
  const fadeInUp = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div ref={containerRef} className="w-full bg-[#020202] text-white min-h-screen font-sans selection:bg-blue-500/30 overflow-x-hidden antialiased relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 sm:pt-40 lg:pt-48 pb-16 sm:pb-24 lg:pb-32 px-3 sm:px-4 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <div className="absolute top-1/4 left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-1/4 right-[-10%] w-[45vw] h-[45vw] bg-purple-600/10 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
        </div>

        <motion.div 
          className="max-w-6xl mx-auto text-center relative z-10 px-2"
          initial="hidden" 
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeInUp} className="mb-6">
             <span className="px-4 py-1.5 rounded-full border border-white/10 bg-zinc-900/40 backdrop-blur-xl text-[10px] font-bold uppercase tracking-widest text-blue-500 font-mono">
               // Unified_JS_Ecosystem
             </span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl lg:text-8xl font-extrabold mb-5 sm:mb-6 tracking-tight uppercase leading-[0.95] sm:leading-[1.05] select-none">
            {nameOfCompany} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-700">Full-Stack.</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
            Building thoughtful web, mobile, and automation experiences with a calm, modern approach from strategy through launch.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. SERVICES PERSPECTIVE GRID */}
      <section className="pb-16 sm:pb-24 px-3 sm:px-4 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {servicesList.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} fadeInUp={fadeInUp} />
          ))}
        </div>
      </section>

      {/* 3. HARDWARE-ACCELERATED RUNTIME MARQUEE */}
      <div className="py-10 sm:py-12 border-y border-white/5 bg-zinc-950/50 overflow-hidden whitespace-nowrap relative flex items-center z-10">
        <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#020202] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#020202] to-transparent z-10 pointer-events-none" />

        <motion.div 
          className="flex whitespace-nowrap gap-16 pr-16 text-zinc-700 font-black tracking-tighter uppercase text-3xl sm:text-5xl"
          animate={{ x: [0, -1200] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
        >
          {[...Array(4)].map((_, groupIdx) => (
            <div key={groupIdx} className="flex gap-16 items-center shrink-0">
              <span>Node.js Architecture</span>
              <div className="w-2 h-2 rounded-full bg-zinc-800" />
              <span className="text-blue-500/40 italic">React Native Hub</span>
              <div className="w-2 h-2 rounded-full bg-zinc-800" />
              <span>Tailwind Design Ops</span>
              <div className="w-2 h-2 rounded-full bg-zinc-800" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* 4. CALL TO ACTION BLOCK PANEL */}
      <section className="py-16 sm:py-24 px-3 sm:px-4 max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="rounded-[2rem] sm:rounded-[2.5rem] p-10 sm:p-24 text-center relative overflow-hidden bg-zinc-950 border border-white/5 shadow-2xl"
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-6xl font-extrabold mb-6 tracking-tight uppercase leading-none text-white">
              Launch Your <br /> <span className="text-blue-600">Ecosystem.</span>
            </h2>
            <p className="text-xs sm:text-base text-zinc-400 mb-10 max-w-xl mx-auto font-normal leading-relaxed">
              Leverage a single orchestrated engine across Web, iOS, and Android platforms. Engineered with absolute Node.js backend scalability and Tailwind JIT runtime efficiency.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
              <Link to="/contact" className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-[0_4px_12px_rgba(37,99,235,0.2)] transition-colors duration-200 active:scale-95 text-center">
                Secure 2026 Slot
              </Link>
              <Link to="/portfolio" className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all duration-200 font-bold text-xs uppercase tracking-widest text-center">
                View JS Portfolio
              </Link>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none select-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none select-none" />
        </motion.div>
      </section>
    </div>
  );
}