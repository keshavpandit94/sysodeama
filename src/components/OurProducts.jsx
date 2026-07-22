import { motion } from 'framer-motion';

export default function OurProducts() {
  // Container variant to handle staggered children execution
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  // Improved, snappier spring/easing curve for the upward reveal
  const fadeInUp = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)", 
      transition: { type: "spring", stiffness: 50, damping: 20 } 
    }
  };

  return (
    <div className="w-full bg-[#030303] text-white min-h-screen selection:bg-blue-500/30 font-sans flex items-center justify-center overflow-hidden relative">
      
      {/* Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.15, 0.08]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[160px]" 
        />
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.08, 0.12, 0.08]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600 rounded-full blur-[160px]" 
        />
      </div>

      {/* Content Wrapper */}
      <section className="relative z-10 px-6 max-w-4xl mx-auto text-center">
        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Subtle Tag/Badge */}
          <motion.span 
            variants={fadeInUp}
            className="px-3 py-1 text-xs font-medium tracking-widest text-blue-400 uppercase bg-blue-500/10 rounded-full border border-blue-500/20 mb-6"
          >
            Our Products
          </motion.span>

          {/* Headline - Fixed leading for large text scales */}
          <motion.h1 
            variants={fadeInUp} 
            className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500 leading-[1.05] pb-2"
          >
            Coming Soon
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={fadeInUp} 
            className="text-lg md:text-xl text-gray-400 max-w-xl font-normal leading-relaxed"
          >
            We are engineering a brand new suite of digital experiences. 
            Something remarkable is just around the corner.
          </motion.p>
        </motion.div>
      </section>
    </div>
  );
}