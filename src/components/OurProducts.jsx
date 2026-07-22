import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function OurProducts() {
  return (
    <div className="w-full bg-[#020202] text-white min-h-screen selection:bg-blue-500/25 overflow-x-hidden antialiased flex items-center justify-center relative">

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-15%] left-[-10%] w-[60vw] h-[60vw] bg-blue-600 rounded-full blur-[160px]"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-600 rounded-full blur-[160px]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_50%,transparent_100%)]" />
      </div>

      {/* Content */}
      <section className="relative z-10 px-4 sm:px-6 py-32 w-full max-w-3xl mx-auto text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="flex flex-col items-center gap-6"
        >
          {/* Icon */}
          <motion.div
            variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
            className="w-20 h-20 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center"
          >
            <svg className="w-9 h-9 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </motion.div>

          {/* Label */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-xs font-semibold uppercase tracking-widest text-blue-500"
          >
            Our Products
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
            className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-[0.95] uppercase"
          >
            Coming<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-600">
              Soon.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-base sm:text-lg text-zinc-400 max-w-md leading-relaxed"
          >
            We are engineering a brand new suite of AI-powered digital products. Something remarkable is just around the corner.
          </motion.p>

          {/* Divider dots */}
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5 } } }}
            className="flex items-center gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
              />
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="flex flex-col sm:flex-row gap-3 items-center mt-2"
          >
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.4)] active:scale-95 text-center"
            >
              Get Notified
            </Link>
            <Link
              to="/"
              className="w-full sm:w-auto px-8 py-4 bg-white/[0.04] border border-white/8 hover:bg-white/[0.08] text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300 text-center"
            >
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}