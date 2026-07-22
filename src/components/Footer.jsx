import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logoImg from '../assets/LOGO.png';
import { navbarBrandName } from '../data/homeData';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'AI Automation', path: '/services' },
  { label: 'Software Products', path: '/services' },
  { label: 'Web Development', path: '/services' },
  { label: 'Mobile Apps', path: '/services' },
  { label: 'Data & Analytics', path: '/services' },
  { label: 'Product Strategy', path: '/services' },
];

const SOCIAL_LINKS = [
  { label: 'X (Twitter)', href: 'https://x.com/sysodeama', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/sysodeama', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
  { label: 'Instagram', href: 'https://www.instagram.com/sysodeama', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
  { label: 'Threads', href: 'https://www.threads.com/@sysodeama', icon: 'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068c0-3.51.85-6.362 2.495-8.422C5.845 1.227 8.6.047 12.18.024h.014c2.814.018 5.125.837 6.87 2.432 1.698 1.553 2.743 3.739 3.107 6.498l-2.556.358c-.3-2.221-1.107-3.956-2.4-5.134-1.284-1.17-3.022-1.764-5.162-1.777h-.011c-2.736.017-4.849.87-6.277 2.533C4.473 6.64 3.747 8.978 3.747 12.068c0 3.09.726 5.428 2.157 7.133 1.428 1.663 3.542 2.516 6.279 2.533h.011c2.5-.017 4.142-.672 5.345-2.14.898-1.104 1.427-2.725 1.572-4.815a7.697 7.697 0 01-2.932.578c-3.18 0-5.065-1.785-5.065-4.78 0-3.018 1.885-4.827 5.065-4.827 1.15 0 2.138.275 2.942.818.805.542 1.402 1.33 1.775 2.342a14.66 14.66 0 00.273-.028l2.556-.361c-.363-2.762-1.408-4.949-3.107-6.5C17.331.88 15.02.061 12.2.044' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#020202] border-t border-white/5 relative overflow-hidden antialiased">

      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-700/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff00_1px,transparent_1px),linear-gradient(to_bottom,#ffffff00_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.015] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* ── Main footer body ── */}
        <div className="py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 sm:gap-12">

          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-white/10 overflow-hidden flex items-center justify-center p-1">
                <img src={logoImg} alt="SYSODEAMA" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight uppercase">
                {navbarBrandName}<span className="text-blue-500">.</span>
              </span>
            </Link>

            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              We build AI-powered software products and automation systems that help businesses move faster, work smarter, and grow with confidence.
            </p>

            {/* Keywords */}
            <div className="flex flex-wrap gap-2">
              {['AI Automation', 'Software', 'Innovation', 'Products'].map(kw => (
                <span key={kw} className="px-2.5 py-1 bg-white/[0.03] border border-white/6 text-[10px] font-semibold uppercase tracking-wider rounded-lg text-zinc-600">
                  {kw}
                </span>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5 pt-1">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="w-9 h-9 rounded-xl bg-zinc-900/60 border border-white/6 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-zinc-800 hover:border-white/12 transition-all duration-300"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={soc.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Navigate */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 mb-5">Navigate</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-blue-500 transition-all duration-300 shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 mb-5">Services</h4>
            <ul className="space-y-3">
              {SERVICE_LINKS.map(link => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-blue-500 transition-all duration-300 shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="space-y-5"
          >
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">Get in Touch</h4>
            <div className="space-y-3">
              <a
                href="mailto:sysodeama@gmail.com"
                className="flex items-start gap-2.5 group"
              >
                <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-zinc-500 group-hover:text-white transition-colors break-all">
                  sysodeama@gmail.com
                </span>
              </a>
              <a
                href="https://wa.me/919234324140"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 group"
              >
                <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm text-zinc-500 group-hover:text-white transition-colors">
                  +91 92343 24140
                </span>
              </a>
              <div className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-zinc-500 leading-snug">
                  Lucknow, Uttar Pradesh<br />India
                </span>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 hover:shadow-[0_4px_20px_rgba(37,99,235,0.4)]"
            >
              Start a Project
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="py-5 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-zinc-600 font-medium">Available for new projects</span>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-xs text-zinc-700">
              &copy; {currentYear} {navbarBrandName} Inc. All rights reserved.
            </p>
            <p className="text-[10px] text-zinc-800 mt-0.5">
              AI Automation · Software Products · Innovation
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}