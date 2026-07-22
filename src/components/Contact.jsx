import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { contactChannels, contactDetails, formOptions } from '../data/contactData';
import { nameOfCompany } from '../data/homeData';

const INPUT_CLASS =
  'w-full rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-500 focus:bg-white/[0.05] focus:outline-none transition-colors duration-200';

const SELECT_CLASS =
  'w-full appearance-none rounded-xl border border-white/8 bg-zinc-950 px-4 py-3.5 text-sm text-zinc-300 focus:border-blue-500 focus:outline-none transition-colors duration-200';

const LABEL_CLASS = 'block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2';

// ─── Info cards on the left ───────────────────────────────────────────────────
const INFO_ITEMS = [
  {
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    label: 'Email',
    value: 'sysodeama@gmail.com',
    href: 'mailto:sysodeama@gmail.com',
  },
  {
    icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    label: 'WhatsApp / Phone',
    value: '+91 9234324140',
    href: 'https://wa.me/919234324140',
  },
  {
    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
    label: 'Location',
    value: 'Lucknow, Uttar Pradesh, India',
    href: null,
  },
  {
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
  },
];

export default function Contact({ selectedPlan }) {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isPersonalQuery = searchParams.get('ref') === 'personal';
  const planFromQuery = searchParams.get('plan');
  const activeSelectedPlan = selectedPlan || planFromQuery;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: isPersonalQuery ? 'Personal Project' : 'General Enquiry',
    budget: isPersonalQuery && activeSelectedPlan ? activeSelectedPlan : 'None',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const api = import.meta.env.VITE_API_URL || 'https://sysodeama-backend.onrender.com';

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: isPersonalQuery ? 'Personal Project' : 'General Enquiry',
      budget: isPersonalQuery && activeSelectedPlan ? activeSelectedPlan : 'None'
    }));
  }, [isPersonalQuery, activeSelectedPlan]);

  useEffect(() => {
    const wakeServer = async () => {
      try { await fetch(api); } catch { /* silent */ }
    };
    wakeServer();
  }, [api]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const response = await fetch(`${api}/send-transmission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          service: isPersonalQuery ? 'Personal Project' : 'General Enquiry',
          budget: isPersonalQuery && activeSelectedPlan ? activeSelectedPlan : 'None',
          message: ''
        });
      } else {
        alert('Message failed to send. Please try emailing us directly.');
      }
    } catch {
      alert('Network error. Please try again shortly.');
    } finally {
      setIsSending(false);
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#020202] text-white selection:bg-blue-500/25 antialiased relative overflow-hidden">

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        <div className="absolute top-[-8%] left-[-10%] h-[50vw] w-[50vw] rounded-full bg-blue-600/8 blur-[160px]" />
        <div className="absolute bottom-[5%] right-[-8%] h-[45vw] w-[45vw] rounded-full bg-indigo-600/6 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── HERO ── */}
        <section className="pt-24 sm:pt-32 pb-12 sm:pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="max-w-3xl space-y-5"
          >
            <motion.p
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="text-xs font-semibold uppercase tracking-widest text-blue-500"
            >
              Get in Touch
            </motion.p>
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]"
            >
              {isPersonalQuery ? "Let's talk about\nyour project." : "Let's build\nsomething\nremarkable."}
            </motion.h1>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="text-base text-zinc-400 leading-relaxed max-w-xl"
            >
              {contactDetails.intro}
            </motion.p>
          </motion.div>

          {/* Quick highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10"
          >
            {contactDetails.quickHighlights.map((item) => (
              <div key={item.title} className="rounded-xl border border-white/6 bg-zinc-950/60 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600 mb-1.5">{item.title}</p>
                <p className="text-sm font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ── MAIN GRID ── */}
        <section className="pb-16 sm:pb-24">
          <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">

            {/* Left: contact info + channels */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Direct info cards */}
              <div className="rounded-2xl border border-white/6 bg-zinc-950/50 p-6 sm:p-7 space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">Reach Us Directly</h2>
                  <p className="text-sm text-zinc-500 mt-1.5 leading-relaxed">
                    {nameOfCompany} responds to all project enquiries within one business day.
                  </p>
                </div>

                <div className="space-y-3">
                  {INFO_ITEMS.map((item) => (
                    <div key={item.label} className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-blue-600/10 border border-blue-500/15 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d={item.icon} />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} target={item.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer"
                            className="text-sm font-medium text-zinc-300 hover:text-blue-400 transition-colors mt-0.5 block">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-zinc-300 mt-0.5">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Channel buttons */}
              <div className="space-y-2.5">
                {contactChannels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith('mailto:') ? '_self' : '_blank'}
                    rel="noreferrer"
                    className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl border border-white/6 bg-zinc-950/50 hover:border-blue-500/25 hover:bg-zinc-950/80 transition-all duration-300"
                  >
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600">{channel.label}</p>
                      <p className="text-sm font-semibold text-white mt-1">{channel.value}</p>
                    </div>
                    <div className="w-8 h-8 rounded-xl border border-white/8 bg-white/[0.03] flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all duration-300">
                      <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social links */}
              <div className="rounded-2xl border border-white/6 bg-zinc-950/50 p-5">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600 mb-3">Follow Our Work</p>
                <div className="flex flex-wrap gap-2">
                  {contactDetails.socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-lg border border-white/6 bg-white/[0.03] text-xs font-semibold text-zinc-500 hover:text-white hover:border-white/12 transition-all duration-200"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: contact form */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl border border-white/6 bg-zinc-950/50 p-6 sm:p-8 overflow-hidden"
            >
              {/* Subtle grid overlay on form card */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff00_1px,transparent_1px),linear-gradient(to_bottom,#ffffff00_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.015] pointer-events-none" />
              <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

              {/* Success overlay */}
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 flex flex-col items-center justify-center rounded-2xl bg-zinc-950/98 backdrop-blur-xl p-8 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mb-5 shadow-[0_0_40px_rgba(37,99,235,0.4)]">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-extrabold uppercase tracking-tight text-white mb-2">Message Sent!</h3>
                    <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
                      We've received your request and will get back to you within 24 hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-white tracking-tight">Send a Message</h2>
                  <p className="text-sm text-zinc-500 mt-1.5">Fill in the details and we'll be in touch shortly.</p>
                </div>

                {/* Selected plan banner */}
                {isPersonalQuery && activeSelectedPlan && (
                  <div className="rounded-xl border border-blue-500/20 bg-blue-600/8 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-0.5">Selected Package</p>
                    <p className="text-sm font-semibold text-white">{activeSelectedPlan}</p>
                  </div>
                )}

                {/* Name + Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={LABEL_CLASS}>Name</label>
                    <input
                      type="text" name="name" value={formData.name}
                      onChange={handleChange} required placeholder="Your full name"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Email</label>
                    <input
                      type="email" name="email" value={formData.email}
                      onChange={handleChange} required placeholder="you@example.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Inquiry type */}
                <div>
                  <label className={LABEL_CLASS}>Inquiry Type</label>
                  <select name="service" value={formData.service} onChange={handleChange} className={SELECT_CLASS}>
                    {formOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Budget if applicable */}
                {activeSelectedPlan && formData.budget !== 'None' && (
                  <div>
                    <label className={LABEL_CLASS}>Selected Plan</label>
                    <select name="budget" value={formData.budget} onChange={handleChange} className={SELECT_CLASS}>
                      <option value="Lite (₹15k)">Lite (₹15k)</option>
                      <option value="Medium (₹30k)">Medium (₹30k)</option>
                      <option value="Scale (₹60k)">Scale (₹60k)</option>
                      <option value="Custom / Enterprise">Custom / Enterprise</option>
                    </select>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className={LABEL_CLASS}>Project Brief</label>
                  <textarea
                    name="message" value={formData.message}
                    onChange={handleChange} required rows={5}
                    placeholder="Tell us about your project — goals, timeline, and what you want to build..."
                    className={`${INPUT_CLASS} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.35)] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
                >
                  {isSending ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : 'Send Message'}
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}