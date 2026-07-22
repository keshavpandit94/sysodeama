import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import visualBannerImg from '../assets/LOGO_PNG.png';
import { featuredBuilds, nameOfCompany } from '../data/homeData';

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1], delay } }
});

const STATS = [
  { value: '8+', label: 'Services Offered' },
  { value: '4+', label: 'Products Shipped' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '24h', label: 'Response Time' },
];

const PILLARS = [
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'AI Automation',
    body: 'We deploy intelligent automation pipelines that eliminate manual work and accelerate decision-making across your entire business operation.',
  },
  {
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    title: 'Software Products',
    body: 'From web platforms to native mobile apps, we engineer scalable software products built on solid foundations and designed to last.',
  },
  {
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    title: 'Innovation',
    body: 'We bring fresh thinking and emerging technologies together — turning ambitious ideas into reliable, production-grade digital experiences.',
  },
];

export default function Home() {
  return (
    <div className="w-full bg-[#020202] text-white selection:bg-blue-500/25 overflow-x-hidden antialiased">

      {/* ─── Ambient Background ─── */}
      <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden">
        <div className="absolute top-[-15%] left-[-10%] w-[55vw] h-[55vw] bg-blue-700/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-[5%] right-[-8%] w-[45vw] h-[45vw] bg-indigo-700/8 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_50%,transparent_100%)]" />
      </div>

      {/* ════════════════════════════════════ HERO ════════════════════════════════════ */}
      <section className="relative min-h-[100svh] flex items-center justify-center pt-24 sm:pt-32 pb-16 px-4 sm:px-6 z-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">

          {/* Copy */}
          <motion.div
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="space-y-7 max-w-3xl"
          >
            {/* Label */}
            <motion.div variants={fadeUp()} className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              </div>
              <span className="text-xs font-semibold text-zinc-400 tracking-widest uppercase">
                AI Automation · Software · Innovation
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp()}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[0.93] uppercase"
            >
              We Build<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600">
                AI‑Powered
              </span>
              <br />Software.
            </motion.h1>

            {/* Sub */}
            <motion.p variants={fadeUp()} className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
              SYSODEAMA is a digital studio specialising in <span className="text-white font-medium">AI automation</span>, intelligent software products, and innovation-led engineering — from early strategy to production launch.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp()} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <Link
                to="/services"
                className="group relative px-7 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-sm uppercase tracking-widest text-white overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2"
              >
                Explore Services
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/portfolio"
                className="px-7 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300 font-bold text-sm uppercase tracking-widest text-zinc-300 hover:text-white flex items-center justify-center"
              >
                View Our Work
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div variants={fadeUp()} className="grid grid-cols-4 gap-4 pt-6 border-t border-white/5">
              {STATS.map(s => (
                <div key={s.label}>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{s.value}</div>
                  <div className="text-[10px] text-zinc-600 font-semibold uppercase tracking-wider mt-0.5 leading-tight">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Logo visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-[340px] h-[340px] xl:w-[400px] xl:h-[400px]">
              {/* Ring decorations */}
              <div className="absolute inset-0 rounded-full border border-white/5 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-blue-500/10 animate-[spin_15s_linear_infinite_reverse]" />
              {/* Card */}
              <div className="absolute inset-8 rounded-[2rem] bg-zinc-950/80 border border-white/8 backdrop-blur-xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:20px_20px]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
                <img
                  src={visualBannerImg}
                  alt="SYSODEAMA — AI Automation & Software Innovation"
                  className="w-3/4 h-3/4 object-contain"
                />
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 -right-2 px-3 py-1.5 bg-blue-600 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white shadow-lg"
              >
                AI-Powered
              </motion.div>
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 -left-2 px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-wider text-zinc-300 shadow-lg"
              >
                Production Ready
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════ PILLARS ════════════════════════════════════ */}
      <section className="relative z-10 py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-500 mb-3">What We Do</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Built on Three Pillars
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative p-7 rounded-2xl bg-zinc-950/60 border border-white/6 hover:border-blue-500/30 hover:bg-zinc-950/80 transition-all duration-400 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-indigo-600/0 group-hover:from-blue-600/[0.03] group-hover:to-indigo-600/[0.02] transition-all duration-500 pointer-events-none" />
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-5">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d={pillar.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{pillar.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">{pillar.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════ PORTFOLIO ═══════════════════════════════════ */}
      <section className="relative z-10 py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-500 mb-3">Featured Work</p>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none uppercase">
                Recent Builds<span className="text-blue-600">.</span>
              </h2>
            </motion.div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white transition-colors shrink-0 group"
            >
              View all projects
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {featuredBuilds.map((proj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group relative ${proj.pos === 'end' ? 'md:mt-20' : ''}`}
              >
                <a href={proj.demo} target="_blank" rel="noreferrer" className="block rounded-2xl overflow-hidden border border-white/6 bg-zinc-950 shadow-2xl hover:border-white/12 transition-all duration-500">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={proj.img}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-50 group-hover:brightness-70"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-bold uppercase tracking-widest text-white shadow-lg">
                        View Project
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  {/* Info */}
                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-400 mb-1.5">{proj.tag}</p>
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">{proj.title}</h3>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════ CTA ═══════════════════════════════════════ */}
      <section className="relative z-10 py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden border border-white/8 bg-zinc-950 p-10 sm:p-16 lg:p-24 text-center"
          >
            {/* BG grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
            {/* Glow orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
            {/* Top line accent */}
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
                Ready to Build<br />
                <span className="text-blue-500">Something Great?</span>
              </h2>
              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
                Whether it's an AI automation system, a web platform, or a full software product — we'll help you plan, build, and ship it right.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.4)] active:scale-95"
                >
                  Start a Project
                </Link>
                <Link
                  to="/services"
                  className="w-full sm:w-auto px-8 py-4 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300"
                >
                  See What We Offer
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}