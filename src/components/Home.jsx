import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

// Production asset resolution hook via Vite compiler
import visualBannerImg from '../assets/LOGO_PNG.png';
import { featuredBuilds, marqueeItems, performanceMetrics, nameOfCompany, companyTagline } from '../data/homeData';

// 3D Perspective Metric Node Component
function PerformanceCard({ box, i }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 250, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 250, damping: 20 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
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
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ delay: i * 0.05 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ y: -6, scale: 1.02, boxShadow: '0 24px 60px rgba(2, 6, 23, 0.35)' }}
      whileTap={{ scale: 0.98 }}
      className="p-7 rounded-[1.75rem] bg-white/[0.03] border border-white/10 backdrop-blur-md flex flex-col justify-between aspect-square shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition-all duration-300 hover:border-blue-500/30 hover:bg-white/[0.06] perspective-1000"
    >
      <span style={{ transform: "translateZ(20px)" }} className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
        {box.label}
      </span>
      <div style={{ transform: "translateZ(45px)" }}>
        <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-1 font-mono">{box.val}</div>
        <div className="text-[10px] text-blue-500 uppercase tracking-widest font-bold">{box.unit}</div>
      </div>
    </motion.div>
  );
}

export default function Home() {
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

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  return (
    <div ref={containerRef} className="w-full bg-[#020202] text-white selection:bg-blue-500/30 font-sans overflow-x-hidden antialiased relative">
      
      {/* GPU Accelerated Ambient Light Blur Canvas Layout Layer */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.22, 0.12], x: [0, 20, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600 rounded-full blur-[140px]"
        />
        <motion.div 
          animate={{ scale: [1.15, 1, 1.15], opacity: [0.08, 0.16, 0.08], x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] bg-purple-600 rounded-full blur-[140px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      {/* 1. HERO SECTION WITH IMAGE BANNER */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-40 pb-16 sm:pb-24 px-3 sm:px-4 overflow-hidden">
        <motion.div 
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center relative z-10 w-full" 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer}
        >
          {/* Left copy container layout block */}
          <div className="lg:col-span-7 text-left space-y-5 sm:space-y-6 order-2 lg:order-1">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-blue-400 font-mono">{nameOfCompany} // DIGITAL STUDIO 2026</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.95] sm:leading-[1.05] uppercase select-none">
              {nameOfCompany.split(' ')[0]} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-700">DIGITAL.</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-2xl leading-relaxed font-normal">
              We design calm, high-performing digital ecosystems that make complex ideas feel effortless. Through thoughtful <span className="text-white font-semibold">AI Automation</span> and refined <span className="text-white font-semibold">Product Strategy</span>, we turn ambitious plans into reliable, beautiful experiences.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center pt-2 sm:pt-4">
              <Link to="/portfolio" className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-blue-600 rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(37,99,235,0.3)] flex items-center justify-center">
                <span className="relative z-10 font-bold text-xs uppercase tracking-widest text-white">Explore Projects</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
              </Link>
              <Link to="/contact" className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 font-bold text-xs uppercase tracking-widest backdrop-blur-md flex items-center justify-center">
                Initiate Discovery
              </Link>
            </motion.div>
          </div>

          {/* Right Image Banner Container Block */}
          <motion.div 
            variants={fadeInUp} 
            className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2"
          >
            <div className="absolute w-72 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none select-none z-0" />
            <div className="relative z-10 w-full max-w-[360px] sm:max-w-[450px] aspect-square rounded-[2rem] sm:rounded-[3rem] p-3 sm:p-4 bg-zinc-950/40 border border-white/5 backdrop-blur-xl shadow-2xl flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:20px_24px] pointer-events-none" />
              <img 
                src={visualBannerImg} 
                alt={`${nameOfCompany} Production Blueprint`} 
                className="w-full h-full object-contain pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. AUTOMATED INFINITE RUNNING HORIZONTAL MARQUEE */}
      <section className="py-10 bg-zinc-950 border-y border-white/5 relative overflow-hidden flex items-center z-10">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#020202] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#020202] to-transparent z-10 pointer-events-none" />
        
        <motion.div 
          className="flex whitespace-nowrap gap-16 pr-16 text-zinc-600 font-black tracking-tighter uppercase text-3xl md:text-4xl"
          animate={{ x: [0, -1200] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
        >
          {[...Array(3)].map((_, groupIdx) => (
            <div key={groupIdx} className="flex gap-16 items-center shrink-0">
              {marqueeItems.map((item, idx) => (
                <div key={idx} className="flex gap-16 items-center">
                  <span className={idx % 2 === 0 ? "text-blue-500/40 font-mono tracking-normal text-2xl sm:text-3xl" : "font-sans text-zinc-400"}>{item}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* 3. PERFORMANCE MATRIX WITH INTERACTIVE 3D PERSPECTIVE TILT */}
      <section className="py-16 sm:py-24 lg:py-36 px-3 sm:px-4 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-3">
               <h2 className="text-blue-500 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">// Strategic Automation</h2>
               <h3 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05]">Engineered <br /> Product <span className="text-blue-600">Design.</span></h3>
            </div>
            <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-lg">
              {nameOfCompany} blends product clarity with production-ready engineering. The result is a smoother experience for users and a more resilient foundation for growth.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-6 border-t border-white/5">
              {[
                { t: "Architecture Core", v: "Zero-Trust", d: "AES-256 GCM Shield" },
                { t: "Logic Pipelines", v: "Microservices", d: "Docker Orchestration" }
              ].map((stat, i) => (
                <div key={i}>
                  <h5 className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest mb-1">{stat.t}</h5>
                  <div className="text-2xl sm:text-3xl font-black text-blue-500 font-mono">{stat.v}</div>
                  <p className="text-[10px] text-zinc-600 uppercase font-medium tracking-wider">{stat.d}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3D Perspective Metric Cards Wrapper */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {performanceMetrics.map((box, i) => (
              <PerformanceCard key={i} box={box} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. RECENT BUILDS: THE SHOWCASE */}
      <section className="py-16 sm:py-24 lg:py-36 px-3 sm:px-4 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-20 md:mb-28 gap-4">
          <h3 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-none uppercase">The <br /> Portfolio<span className="text-blue-600">.</span></h3>
          <Link to="/portfolio" className="text-xs font-bold uppercase tracking-widest border-b border-blue-500 pb-1.5 hover:text-blue-400 transition-colors">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-16">
          {featuredBuilds.map((proj, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className={`relative group ${proj.pos === 'end' ? 'md:mt-28' : ''}`}
            >
              <a href={proj.demo} target="_blank" rel="noreferrer" className="block relative aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 cursor-pointer shadow-2xl">
                <img src={proj.img} alt={proj.title} loading="lazy" className="w-full h-full object-cover transition-all duration-[1.2s] ease-[0.16, 1, 0.3, 1] group-hover:scale-105 opacity-60 group-hover:opacity-90 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px]">
                  <span className="px-5 py-2 rounded-full border border-white/10 bg-zinc-950/80 font-mono text-[10px] tracking-widest text-blue-400 uppercase">
                    // Launch_Application
                  </span>
                </div>

                <div className="absolute bottom-8 left-8 right-8 z-10">
                  <p className="text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-2">{proj.tag}</p>
                  <h4 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">{proj.title}</h4>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. CTA PANEL */}
      <section className="py-16 sm:py-24 px-3 sm:px-4 max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 lg:p-24 text-center relative overflow-hidden bg-zinc-950 border border-white/5 shadow-2xl"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-4xl sm:text-6xl font-extrabold mb-8 tracking-tight uppercase leading-none text-white">
              Deploy Your <br /> <span className="text-blue-600">Product.</span>
            </h2>
            <Link to="/contact" className="inline-block px-10 py-5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95 shadow-md">
              Initiate System Protocol
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none select-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none select-none" />
        </motion.div>
      </section>

    </div>
  );
}