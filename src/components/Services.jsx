import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesList } from '../data/servicesData';
import { nameOfCompany } from '../data/homeData';

// ─── Service Card — horizontal layout with left icon column ───
function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08 }}
      className="group relative flex gap-5 sm:gap-6 p-6 sm:p-7 rounded-2xl bg-zinc-950/50 border border-white/6 hover:border-blue-500/25 hover:bg-zinc-950/80 transition-all duration-400 overflow-hidden"
    >
      {/* Subtle hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-transparent group-hover:from-blue-600/[0.025] transition-all duration-500 pointer-events-none rounded-2xl" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/0 group-hover:via-blue-500/20 to-transparent transition-all duration-500" />

      {/* Left icon */}
      <div className="shrink-0">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${service.color} to-zinc-950 flex items-center justify-center border border-white/5 shadow-lg group-hover:scale-105 transition-transform duration-300`}>
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={service.icon} />
          </svg>
        </div>
      </div>

      {/* Right content */}
      <div className="flex-1 min-w-0 space-y-3 relative z-10">
        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors duration-300 tracking-tight">
          {service.title}
        </h3>
        <p className="text-sm text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">
          {service.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 bg-white/[0.03] border border-white/8 text-[10px] font-semibold uppercase tracking-wider rounded-lg text-zinc-500 group-hover:text-blue-400 group-hover:border-blue-500/20 transition-colors">
              {tag}
            </span>
          ))}
        </div>

        {/* Deliverables */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-white/5">
          {service.deliverables.map((item) => (
            <div key={item} className="flex items-start gap-2 text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">
              <svg className="w-3 h-3 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span className="leading-snug">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <div className="w-full bg-[#020202] text-white min-h-screen selection:bg-blue-500/25 overflow-x-hidden antialiased">

      {/* ── HERO ── */}
      <section className="relative pt-24 sm:pt-32 pb-14 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <div className="absolute top-0 left-[-10%] w-[55vw] h-[55vw] bg-blue-600/8 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-[-10%] w-[45vw] h-[45vw] bg-indigo-600/6 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
        </div>

        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-xs font-semibold uppercase tracking-widest text-blue-500 mb-4"
          >
            What We Build
          </motion.p>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight uppercase leading-[0.95]"
          >
            {nameOfCompany} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Services.
            </span>
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed"
          >
            From AI automation pipelines to full-stack software products — we deliver end-to-end engineering with a focus on quality, speed, and lasting impact.
          </motion.p>
        </motion.div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto relative z-10">
        {/* AI-First label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-white/5" />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600">8 core capabilities</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {servicesList.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* ── AI HIGHLIGHT BAND ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-blue-600/10 border border-blue-500/20 p-7 sm:p-10 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3">AI-First Approach</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4">
            Every product we ship is built with AI in mind.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            We integrate automation, intelligent agents, and machine learning wherever they make your product smarter — not just as an afterthought, but as a core design principle.
          </p>
        </motion.div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          className="rounded-3xl p-10 sm:p-20 text-center relative overflow-hidden bg-zinc-950 border border-white/6 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase leading-tight">
              Let's Build Your <span className="text-blue-500">Next Product.</span>
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Tell us what you're building. We'll help you pick the right stack, architecture, and AI strategy to get there faster.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 items-center">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.4)] active:scale-95"
              >
                Start a Project
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto px-8 py-4 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}