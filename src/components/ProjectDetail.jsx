import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projectsData';

const accentMap = {
  blue: { text: 'text-blue-400', bg: 'bg-blue-600', border: 'border-blue-500/30', glow: 'bg-blue-600/10' },
  indigo: { text: 'text-indigo-400', bg: 'bg-indigo-600', border: 'border-indigo-500/30', glow: 'bg-indigo-600/10' },
  cyan: { text: 'text-cyan-400', bg: 'bg-cyan-600', border: 'border-cyan-500/30', glow: 'bg-cyan-600/10' },
  orange: { text: 'text-orange-400', bg: 'bg-orange-600', border: 'border-orange-500/30', glow: 'bg-orange-600/10' },
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectsData.find(p => p.slug === slug);

  if (!project) return <Navigate to="/portfolio" replace />;

  const accent = accentMap[project.accentColor] || accentMap.blue;

  const fadeInUp = {
    hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  const currentIndex = projectsData.findIndex(p => p.slug === slug);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];
  const prevProject = projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];

  return (
    <div className="w-full bg-[#020202] text-white min-h-screen selection:bg-blue-500/30 overflow-x-hidden antialiased">

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden">
        <div className={`absolute top-[-5%] left-[-10%] w-[55vw] h-[55vw] ${accent.glow} rounded-full blur-[160px] opacity-60`} />
        <div className="absolute bottom-[10%] right-[-8%] w-[40vw] h-[40vw] bg-purple-600/8 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_50%,transparent_100%)]" />
      </div>

      <div className="relative z-10">

        {/* ── HERO ── */}
        <section className="pt-24 sm:pt-32 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to Portfolio
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start"
          >
            {/* Left: project info */}
            <div className="space-y-6">
              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
                <span className={`text-xs font-semibold uppercase tracking-widest ${accent.text}`}>
                  {project.type}
                </span>
                <span className="text-zinc-700 text-xs">·</span>
                <span className="text-zinc-500 text-xs">{project.year}</span>
                <span className="text-zinc-700 text-xs">·</span>
                <span className="text-zinc-500 text-xs">{project.category}</span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.0] uppercase"
              >
                {project.title}
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-base sm:text-lg text-zinc-400 leading-relaxed"
              >
                {project.longDescription}
              </motion.p>

              {/* Live button */}
              {project.demo && (
                <motion.div variants={fadeInUp}>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2.5 px-7 py-3.5 ${accent.bg} hover:opacity-90 text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300 active:scale-95 shadow-lg`}
                  >
                    View Live Project
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </motion.div>
              )}

              {/* Tech stack */}
              <motion.div variants={fadeInUp} className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1.5 bg-white/[0.03] border ${accent.border} text-xs font-semibold uppercase tracking-wider rounded-lg ${accent.text}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: project image */}
            <motion.div
              variants={fadeInUp}
              className="relative rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl aspect-[4/3] sm:aspect-[16/10]"
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover opacity-70"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} mix-blend-overlay opacity-60`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Year badge */}
              <div className="absolute bottom-5 left-5 px-4 py-2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full">
                <span className="text-xs font-semibold text-zinc-300">{project.year}</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ── FEATURES ── */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10">
              <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${accent.text}`}>
                Key Features
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                What We Built
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="flex items-start gap-3.5 p-5 rounded-2xl bg-zinc-950/50 border border-white/5 hover:border-white/10 transition-colors"
                >
                  <div className={`w-5 h-5 rounded-full ${accent.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">{feature}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── PROJECT NAVIGATION ── */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="border-t border-white/5 pt-10 sm:pt-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600 text-center mb-8">
              More Projects
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to={`/portfolio/${prevProject.slug}`}
                className="group flex flex-col gap-1.5 p-5 rounded-2xl bg-zinc-950/50 border border-white/5 hover:border-white/15 transition-all duration-300"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">
                  ← Previous
                </span>
                <span className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                  {prevProject.title}
                </span>
              </Link>
              <Link
                to={`/portfolio/${nextProject.slug}`}
                className="group flex flex-col gap-1.5 p-5 rounded-2xl bg-zinc-950/50 border border-white/5 hover:border-white/15 transition-all duration-300 sm:text-right"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">
                  Next →
                </span>
                <span className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                  {nextProject.title}
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
          <motion.div
            className="rounded-[2rem] p-10 sm:p-16 text-center relative overflow-hidden bg-zinc-950 border border-white/5 shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative z-10 max-w-lg mx-auto space-y-5">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase leading-tight">
                Want something <span className="text-blue-600">like this?</span>
              </h2>
              <p className="text-zinc-400 text-base leading-relaxed">
                We'll help you plan, design, and ship a product you're proud of.
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-white text-black font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95"
              >
                Start a Project
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
          </motion.div>
        </section>
      </div>
    </div>
  );
}
