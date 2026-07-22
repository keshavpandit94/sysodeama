import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { projectsData } from '../data/projectsData';
import { nameOfCompany } from '../data/homeData';

// Individual 3D Interactive Card Component
function PortfolioCard({ project }) {
  const cardRef = useRef(null);

  // Structural normalized cursor variables
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform coordinates into crisp multi-axis physical angular ranges
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 280, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 280, damping: 22 });

  // Floating inner layer depth metrics (Parallax layer)
  const layerX = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 280, damping: 22 });
  const layerY = useSpring(useTransform(y, [-0.5, 0.5], [-8, 8]), { stiffness: 280, damping: 22 });

  const handleMouseMove = (e) => {
    // Production Guard: Halt transformations on mobile/touch interfaces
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
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
      whileHover={{ y: window.matchMedia('(hover: none)').matches ? 0 : -10, scale: 1.01, boxShadow: '0 24px 60px rgba(2, 6, 23, 0.35)' }}
      whileTap={{ scale: 0.98 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative bg-zinc-950/40 rounded-[2.5rem] border border-white/5 flex flex-col justify-between overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-white/15 perspective-1000 cursor-default"
    >
      <div>
        {/* Visual Canvas Panel Link Wrapper */}
        <a 
          href={project.demo} 
          target="_blank" 
          rel="noreferrer" 
          className="block relative aspect-[4/5] w-full overflow-hidden select-none"
          title="Open Live Instance"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Base Color Mask Layer */}
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 ease-out group-hover:scale-105 opacity-80`} />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px]" />

          {/* Sub-Element Parallax Extrusion */}
          <motion.div 
            style={{ 
              x: layerX, 
              y: layerY,
              transformZ: 50, // Lifts the badge mask above the background layout plane
            }}
            className="absolute inset-8 border border-white/10 rounded-[1.5rem] backdrop-blur-[2px] bg-black/10 flex flex-col items-center justify-center p-6 shadow-2xl"
          >
            <div className="w-8 h-[1px] bg-blue-500 mb-4 shadow-[0_0_8px_#3b82f6]" />
            <span className="text-[8px] font-mono tracking-[0.4em] text-zinc-500 mb-1.5 uppercase">System_ID</span>
            <span className="text-xs font-mono text-zinc-300 tracking-tight font-bold">{project.uid}</span>
            <span className="text-[8px] font-mono tracking-widest text-blue-400 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">// CLICK_TO_LAUNCH</span>
          </motion.div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/70 backdrop-blur-xl border border-white/5 rounded-full text-[9px] font-bold uppercase tracking-widest text-blue-400">
            {project.category}
          </div>
        </a>

        {/* Informational Layer Details */}
        <div className="p-8 space-y-5">
          <h3 className="text-2xl font-extrabold tracking-tight uppercase text-white group-hover:text-blue-500 transition-colors duration-300">
            {project.title}
          </h3>
          
          <div className="grid grid-cols-2 gap-4 py-3.5 border-y border-white/5">
            {Object.entries(project.stats || {}).map(([key, val]) => (
              <div key={key}>
                <p className="text-[8px] font-black uppercase tracking-widest text-zinc-600 mb-0.5">{key}</p>
                <p className="text-xs font-mono text-zinc-400 font-semibold">{val}</p>
              </div>
            ))}
          </div>

          <p className="text-zinc-400 leading-relaxed text-sm font-normal">
            {project.description}
          </p>
        </div>
      </div>

      {/* Tech Tags Footer Container */}
      <div className="p-8 pt-0 space-y-5">
        <div className="flex flex-wrap gap-1">
          {project.tech.map((t, i) => (
            <span key={i} className="px-2.5 py-1 bg-white/[0.03] border border-white/5 text-[9px] font-mono font-medium uppercase tracking-wider rounded-md text-zinc-400">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4 pt-1">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-[10px] font-mono tracking-wider text-zinc-500 hover:text-white transition-colors">
              // SOURCE_CODE
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-[10px] font-mono tracking-wider text-blue-500 hover:text-blue-400 transition-colors">
              // LIVE_INST
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const categories = ['All', 'Web Ecosystems', 'Native Mobile', 'Backend Architecture'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <div ref={containerRef} className="w-full bg-[#020202] text-white min-h-screen selection:bg-blue-500/30 overflow-x-hidden antialiased relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-36 sm:pt-48 pb-20 sm:pb-32 px-3 sm:px-4 overflow-hidden flex items-center justify-center">
        <motion.div style={{ y }} className="absolute inset-0 z-0 pointer-events-none select-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-[-10%] w-[40vw] h-[40vw] bg-purple-600/10 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
        </motion.div>

        <motion.div 
          className="max-w-6xl mx-auto text-center relative z-10 px-2"
          initial="hidden" animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-zinc-900/40 backdrop-blur-xl text-[10px] font-bold uppercase tracking-widest text-blue-500 font-mono">
              // The_Deployment_Log_2026
            </span>
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 sm:mb-8 tracking-tight uppercase leading-[0.95] sm:leading-[1.05]">
            Visual <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-700">Craft.</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
            A curated record of launch-ready systems shaped with thoughtful product flows, modern engineering, and measurable impact.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. CATEGORY SELECTION FILTERS */}
      <section className="py-4 sm:py-6 px-3 sm:px-4 max-w-7xl mx-auto relative z-20">
        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-all duration-300 border backdrop-blur-md active:scale-95
                ${filter === cat 
                  ? 'bg-white text-black border-white shadow-xl' 
                  : 'bg-zinc-900/30 text-zinc-400 border-white/5 hover:border-white/20 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3. 3D CARD PLATFORM INDEX GRID */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 4. PERFORMANCE FOOTER INDEX */}
      <section className="py-16 sm:py-24 px-3 sm:px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center border-t border-white/5 pt-12 sm:pt-16">
          {[
            { stat: "99.9%", label: "Deployment Success" },
            { stat: "0ms", label: "Logic Latency" },
            { stat: "50+", label: "Ecosystems Shipped" },
            { stat: "24/7", label: "Runtime Support" }
          ].map((item, i) => (
            <div key={i}>
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-1 uppercase font-mono">{item.stat}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-600 font-mono">{item.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}