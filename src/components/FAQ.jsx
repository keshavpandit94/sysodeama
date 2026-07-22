import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { faqs } from '../data/faqData';

const FAQItem = ({ faq, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="border-b border-white/5 py-4"
    >
      <button
        className="w-full flex justify-between items-center text-left py-4 gap-4 text-white group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-base sm:text-lg font-bold tracking-tight group-hover:text-blue-400 transition-colors duration-300">
          {faq.question}
        </span>
        
        {/* Modern Interactive Plus/Minus Toggle Indicator */}
        <div className="relative w-5 h-5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-blue-500/40 rounded-lg bg-zinc-900/50 transition-colors duration-300">
          <motion.div 
            animate={{ rotate: isOpen ? 90 : 0 }}
            className="absolute w-2.5 h-[1.5px] bg-zinc-400 group-hover:bg-blue-400 transition-colors"
          />
          <motion.div 
            animate={{ rotate: isOpen ? 90 : 90, scaleY: isOpen ? 0 : 1 }}
            className="absolute w-2.5 h-[1.5px] bg-zinc-400 group-hover:bg-blue-400 transition-colors origin-center"
          />
        </div>
      </button>

      {/* Smooth height-transition expansion window */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="overflow-hidden"
          >
            <div className="pb-6 pt-2 text-zinc-400 text-sm sm:text-base leading-relaxed font-normal max-w-2xl font-sans">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function FAQ() {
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
    <div className="w-full bg-[#020202] text-white min-h-screen selection:bg-blue-500/30 font-sans antialiased relative">
      
      {/* Background Matrix & Blur Meshes */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] bg-purple-600/10 rounded-full blur-[140px]" />
        
        {/* Precision Layout Grid Layer */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      <section className="relative z-10 pt-48 pb-32 px-4 max-w-4xl mx-auto">
        
        {/* Header Block */}
        <motion.div 
          className="text-center mb-20"
          initial="hidden" 
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-zinc-900/40 backdrop-blur-xl text-[10px] font-bold uppercase tracking-widest text-blue-500 font-mono">
              // Knowledge_Base
            </span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl sm:text-7xl md:text-8xl font-extrabold mb-6 tracking-tight uppercase leading-none">
            FAQ<span className="text-blue-600">.</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
            Frequently asked system questions regarding protocols, tech infrastructure, and project telemetry.
          </motion.p>
        </motion.div>

        {/* Accordion Interface Container */}
        <div className="bg-zinc-950/40 border border-white/5 rounded-[2.5rem] p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}