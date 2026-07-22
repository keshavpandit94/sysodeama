import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// FIXED: Restored missing hooks to clear the ReferenceError
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { pricingTiers } from '../data/pricingData';
import { faqs } from '../data/faqData';

// Interactive 3D Card Shell Component
function PricingCard({ tier, handleSelectPlan, fadeInUp }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Translate directional vectors into precise physical angle tilts
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 260, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 260, damping: 22 });

  const handleMouseMove = (e) => {
    // Production Fix: Halt transformations on mobile/touch interfaces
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
      variants={fadeInUp}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative bg-zinc-950/40 p-6 sm:p-8 rounded-[2rem] border border-white/5 backdrop-blur-xl flex flex-col justify-between shadow-2xl transition-all duration-300 perspective-1000 cursor-default
        ${tier.isPopular ? 'border-blue-500/30 bg-zinc-950/60 ring-1 ring-blue-500/10 shadow-[0_20px_50px_rgba(37,99,235,0.08)]' : 'hover:border-white/15'}
      `}
    >
      {tier.isPopular && (
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_12px_#3b82f6]" />
      )}

      <div className="mb-8 transition-transform duration-300 ease-out" style={{ transform: "translateZ(30px)" }}>
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-2xl font-extrabold tracking-tight uppercase text-white">{tier.name}</h3>
          {tier.isPopular && (
            <span className="px-2.5 py-0.5 rounded-md border border-blue-500/20 bg-blue-500/10 font-mono text-[8px] font-bold text-blue-400 uppercase tracking-widest">
              Popular
            </span>
          )}
        </div>
        <p className="text-blue-400 font-mono text-[9px] uppercase tracking-widest mb-6 font-bold">{tier.target}</p>
        
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-4xl sm:text-5xl font-black tracking-tight text-white">{tier.range}</span>
          <span className="text-zinc-600 font-mono text-[9px] uppercase tracking-wider">/ base</span>
        </div>
        
        <div className="px-3 py-1.5 rounded-xl bg-zinc-900/50 border border-white/5 inline-flex items-center gap-2 text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
          Sprint: {tier.time}
        </div>
        
        <p className="text-xs text-zinc-500 mt-4 leading-relaxed font-normal">
          {tier.description}
        </p>
      </div>

      <ul className="mb-8 space-y-4 border-t border-white/5 pt-6 flex-grow" style={{ transform: "translateZ(20px)" }}>
        {tier.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 group/item">
            <div className="mt-1.5 w-1 h-1 rounded-full bg-zinc-700 group-hover/item:bg-blue-500 transition-colors duration-200 shrink-0" />
            <span className="text-zinc-400 text-xs font-normal tracking-wide group-hover/item:text-white transition-colors duration-200">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => handleSelectPlan(tier.contactValue)}
        className={`
          w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all text-center relative overflow-hidden active:scale-[0.98] z-10
          ${tier.isPopular ? 'bg-blue-600 text-white shadow-lg hover:bg-blue-500' : 'bg-white/5 text-white hover:bg-white/10'}
        `}
        style={{ transform: "translateZ(40px)" }}
      >
        <span className="relative z-10">Initiate Workflow</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
      </button>
    </motion.div>
  );
}

export default function Pricing({ setSelectedPlan }) {
  const [openFaq, setOpenFaq] = useState(null);
  const navigate = useNavigate();

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    navigate(`/contact?ref=personal&plan=${encodeURIComponent(plan)}`);
  };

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
    // FIXED: Ensured main wrapper has explicit 'relative' positioning context layout for scroll progression checks
    <div className="w-full bg-[#020202] text-white min-h-screen selection:bg-blue-500/30 font-sans antialiased relative">
      
      {/* Background Graphic Meshes */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <motion.div 
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[140px]"
        />
        <motion.div 
          animate={{ scale: [1.15, 1, 1.15], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-0 right-[-10%] w-[45vw] h-[45vw] bg-indigo-600/20 rounded-full blur-[140px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative pt-36 sm:pt-48 pb-20 sm:pb-32 px-3 sm:px-4 overflow-hidden flex items-center justify-center">
        <motion.div 
          className="max-w-5xl mx-auto text-center relative z-10 px-2"
          initial="hidden" animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-zinc-900/40 backdrop-blur-xl text-[10px] font-bold uppercase tracking-widest text-blue-500 font-mono">
              // Pricing_Protocol_2026
            </span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl lg:text-8xl font-extrabold mb-6 sm:mb-8 tracking-tight uppercase leading-[0.95] sm:leading-[1.05]">
            Fixed <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-700">Velocity.</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
            Eliminating scope creep through milestone-driven engineering and transparent resource allocation maps.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. PRICING ARCHITECTURE GRID */}
      <section className="px-3 sm:px-4 max-w-[95rem] mx-auto relative z-20 pb-16 sm:pb-24">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {pricingTiers.map((tier, index) => (
            <PricingCard 
              key={index}
              tier={tier}
              handleSelectPlan={handleSelectPlan}
              fadeInUp={fadeInUp}
            />
          ))}
        </motion.div>
      </section>

      {/* 3. PLATFORM FAQ MATRIX INTELLIGENCE */}
      <section className="py-16 sm:py-24 px-3 sm:px-4 max-w-4xl mx-auto border-t border-white/5 relative z-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-6">
          <div className="space-y-2">
            <h2 className="text-blue-500 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">// Intelligence_Desk</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">FAQ Pipeline</h3>
          </div>
          
          <Link 
            to="/faq" 
            className="text-xs font-bold uppercase tracking-widest text-zinc-400 border-b border-blue-500 pb-1 hover:text-blue-400 transition-colors shrink-0 flex items-center group/btn"
          >
            Access Full Knowledge Base
            <span className="translate-x-0 group-hover/btn:translate-x-1 transition-transform duration-200 ml-1">→</span>
          </Link>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-zinc-950/30 rounded-2xl border border-white/5 overflow-hidden backdrop-blur-xl">
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full text-left px-6 sm:px-8 py-6 flex items-center justify-between gap-4 group"
              >
                <span className="font-bold text-zinc-200 text-sm sm:text-base tracking-tight group-hover:text-blue-400 transition-colors duration-200">
                  {faq.question}
                </span>
                <div className="relative w-5 h-5 flex items-center justify-center border border-white/10 rounded-lg bg-zinc-900/40 transition-colors duration-200 group-hover:border-blue-500/30">
                  <motion.span 
                    animate={{ rotate: openFaq === index ? 90 : 0 }} 
                    className="text-zinc-500 text-sm font-mono absolute"
                  >
                    {openFaq === index ? "−" : "+"}
                  </motion.span>
                </div>
              </button>
              
              <AnimatePresence initial={false}>
                {openFaq === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 sm:px-8 pb-6 text-zinc-400 text-sm leading-relaxed border-t border-white/5 pt-4 font-normal font-sans">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FINAL SCALE CONVERTOR CTA */}
      <section className="py-16 sm:py-24 px-3 sm:px-4 max-w-7xl mx-auto relative z-20">
        <motion.div 
          className="rounded-[2.5rem] p-12 sm:p-24 text-center relative overflow-hidden bg-zinc-950 border border-white/5 shadow-2xl"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-4xl sm:text-6xl font-extrabold mb-8 tracking-tight uppercase leading-none text-white">
              Ready to <br /> <span className="text-blue-600">Ascend?</span>
            </h2>
            <Link to="/contact" className="inline-block px-10 py-5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95 shadow-md">
              Secure Your Slot
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none select-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none select-none" />
        </motion.div>
      </section>
    </div>
  );
}