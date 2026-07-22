import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { projectsData } from '../data/projectsData';

// ─── Portfolio Card — clean image-first with info panel ───
function PortfolioCard({ project, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group relative bg-zinc-950 rounded-2xl border border-white/6 overflow-hidden hover:border-white/12 transition-all duration-400 flex flex-col"
    >
      {/* Image zone */}
      <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px]" />
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/portfolio/${project.slug}`}
            className="px-5 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-blue-50 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            Details
          </Link>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-blue-500 transition-colors flex items-center gap-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              Live
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>

        {/* Category pill */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-semibold uppercase tracking-widest text-zinc-300">
          {project.category}
        </div>
        {/* Year */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-semibold text-zinc-400">
          {project.year}
        </div>
      </div>

      {/* Info panel */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed mt-1.5 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
          {project.tech.slice(0, 4).map((t, i) => (
            <span key={i} className="px-2.5 py-1 bg-white/[0.03] border border-white/6 text-[10px] font-semibold uppercase tracking-wider rounded-lg text-zinc-500">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2.5 py-1 bg-white/[0.03] border border-white/6 text-[10px] font-semibold rounded-lg text-zinc-600">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2.5 pt-1 border-t border-white/5">
          <Link
            to={`/portfolio/${project.slug}`}
            className="flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/6 hover:border-white/12 rounded-xl transition-all duration-300"
          >
            Case Study
          </Link>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5"
            >
              View Live
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Ecosystems', 'Native Mobile', 'Backend Architecture'];
  const filteredProjects = filter === 'All' ? projectsData : projectsData.filter(p => p.category === filter);

  return (
    <div className="w-full bg-[#020202] text-white min-h-screen selection:bg-blue-500/25 overflow-x-hidden antialiased">

      {/* ── HERO ── */}
      <section className="relative pt-24 sm:pt-32 pb-14 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <div className="absolute top-[-5%] left-[-10%] w-[55vw] h-[55vw] bg-blue-600/8 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-[-10%] w-[40vw] h-[40vw] bg-indigo-600/6 rounded-full blur-[140px]" />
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
            Our Work
          </motion.p>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight uppercase leading-[0.95]"
          >
            Built with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Precision.
            </span>
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-base sm:text-lg text-zinc-400 max-w-lg mx-auto leading-relaxed"
          >
            A curated collection of AI-powered and software products we've designed, engineered, and shipped.
          </motion.p>
        </motion.div>
      </section>

      {/* ── FILTERS ── */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 border
                ${filter === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-[0_4px_20px_rgba(37,99,235,0.3)]'
                  : 'bg-white/[0.03] text-zinc-500 border-white/6 hover:border-white/12 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <PortfolioCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 border-t border-white/5 pt-12 text-center">
          {[
            { stat: '4+', label: 'Products Shipped' },
            { stat: '100%', label: 'Client Satisfaction' },
            { stat: '3', label: 'Industry Verticals' },
            { stat: '24h', label: 'Response Time' }
          ].map((item, i) => (
            <div key={i}>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1.5">{item.stat}</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-600">{item.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}