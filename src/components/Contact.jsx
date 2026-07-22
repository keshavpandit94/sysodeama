import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { contactChannels, contactDetails, formOptions } from '../data/contactData';
import { nameOfCompany } from '../data/homeData';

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

  const api = 'https://software-agency-backend.onrender.com';

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: isPersonalQuery ? 'Personal Project' : 'General Enquiry',
      budget: isPersonalQuery && activeSelectedPlan ? activeSelectedPlan : 'None'
    }));
  }, [isPersonalQuery, activeSelectedPlan]);

  useEffect(() => {
    const wakeServer = async () => {
      try {
        await fetch(api);
      } catch {
        // background timeout guard
      }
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
        alert('Transmission routing failed. Please use direct email nodes.');
      }
    } catch {
      alert('Network Handshake Error. Please try again shortly.');
    } finally {
      setIsSending(false);
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <div className="min-h-screen w-full bg-[#020202] text-white selection:bg-blue-500/30 font-sans antialiased relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-[-8%] left-[-10%] h-[38vw] w-[38vw] rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[-8%] h-[40vw] w-[40vw] rounded-full bg-fuchsia-600/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      <section className="relative z-10 px-3 sm:px-4 pb-8 sm:pb-10 pt-28 sm:pt-36 sm:pb-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-8">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="max-w-3xl space-y-4">
            <motion.p variants={fadeInUp} className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-400 font-mono">
              {contactDetails.eyebrow}
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-3.5xl sm:text-4xl lg:text-6xl font-black uppercase leading-tight sm:leading-tight">
              {isPersonalQuery ? 'Direct line for your project.' : contactDetails.title}
            </motion.h1>
            <motion.p variants={fadeInUp} className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {contactDetails.intro}
            </motion.p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {contactDetails.quickHighlights.map((item, index) => (
              <motion.div key={item.title} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-4 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">{item.title}</p>
                <p className="mt-2 text-sm font-semibold text-white">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-3 sm:px-4 pb-16 sm:pb-24">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }} className="space-y-4 sm:space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">
              <motion.h2 variants={fadeInUp} className="text-2xl font-bold uppercase tracking-tight text-white">Reach us directly</motion.h2>
              <motion.p variants={fadeInUp} className="mt-3 text-sm leading-relaxed text-zinc-400">
                Use any of the channels below for a quick response. {nameOfCompany} replies to project inquiries, partnerships, and general questions within one business day.
              </motion.p>

              <div className="mt-6 space-y-3">
                {contactChannels.map((channel, index) => (
                  <motion.a
                    key={channel.label}
                    variants={fadeInUp}
                    href={channel.href}
                    target={channel.href.startsWith('mailto:') ? '_self' : '_blank'}
                    rel="noreferrer"
                    className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">{channel.label}</p>
                        <p className="mt-1 text-sm font-semibold text-white">{channel.value}</p>
                      </div>
                      <div className="rounded-full border border-white/10 bg-zinc-900/80 p-2 text-blue-400 transition-colors group-hover:text-white">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H4" />
                        </svg>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-zinc-950/70 p-6 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400">Location</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {contactDetails.location.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-zinc-950/70 p-6 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-fuchsia-400">Availability</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{contactDetails.availability}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {contactDetails.socialLinks.map((social) => (
                    <a key={social.name} href={social.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-zinc-400 transition hover:border-blue-500/40 hover:text-white">
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 lg:p-10">
            <AnimatePresence>
              {isSubmitted && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 flex flex-col items-center justify-center rounded-[2rem] bg-black/95 p-6 text-center backdrop-blur-2xl">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 shadow-xl shadow-blue-500/20">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tight text-white">Transmission sent</h3>
                  <p className="mt-2 max-w-xs text-sm text-zinc-400">Your request is queued and we will follow up shortly.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
              {isPersonalQuery && activeSelectedPlan && (
                <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 backdrop-blur-xl">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300">Selected package</p>
                      <p className="mt-1 text-sm font-semibold text-white">{activeSelectedPlan}</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                      Inquiry: {formData.service}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400">Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-500 focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-500 focus:outline-none" />
                </div>
              </div>

              <div className="grid gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400">Inquiry type</label>
                  <select name="service" value={formData.service} onChange={handleChange} className="w-full appearance-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3.5 text-sm text-zinc-200 focus:border-blue-500 focus:outline-none">
                    {formOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {activeSelectedPlan && formData.budget !== 'None' && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-fuchsia-400">Selected plan</label>
                    <select name="budget" value={formData.budget} onChange={handleChange} className="w-full appearance-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3.5 text-sm text-zinc-200 focus:border-fuchsia-500 focus:outline-none">
                      <option value="Lite (₹15k)">Lite (₹15k)</option>
                      <option value="Medium (₹30k)">Medium (₹30k)</option>
                      <option value="Scale (₹60k)">Scale (₹60k)</option>
                      <option value="Custom / Enterprise">Custom / Enterprise</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400">Project brief</label>
                <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" placeholder="Share your goals, timeline, and what you want to build..." className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-500 focus:outline-none" />
              </div>

              <button type="submit" disabled={isSending} className="w-full rounded-xl bg-blue-600 px-4 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60">
                {isSending ? 'Sending request...' : 'Send request'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}