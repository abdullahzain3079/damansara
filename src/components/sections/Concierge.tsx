"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Sparkles, Car, Eye, Building2, ConciergeBell, CheckCircle,
  Star, Shield, ChevronLeft, ChevronRight, Anchor, Home,
} from "lucide-react";

const bgSlides = [
  { src: "/page_18_img_1.jpeg", label: "Grand Entrance Lobby" },
  { src: "/page_9_img_1.jpeg", label: "L67 Infinity Sky Pool" },
  { src: "/page_10_img_2.jpeg", label: "L66 Sky Garden & Lounge" },
  { src: "/page_4_img_3.jpeg", label: "Facade - Jalan Damansara Heights" },
  { src: "/page_15_img_3.jpeg", label: "Residence Interior" },
  { src: "/page_15_img_5.jpeg", label: "Premium Suite" },
];

// OFFICIAL CONCIERGE SERVICES
const officialServices = [
  {
    icon: ConciergeBell, // Replaced Sparkles
    title: "Housekeeping & Cleaning",
    subtitle: "Official Service",
    desc: "Professional housekeeping tailored to your schedule, ensuring your residence remains pristine and welcoming.",
    color: "#6ee7b7",
    glow: "rgba(110,231,183,0.22)",
  },
  {
    icon: Anchor,
    title: "Limousine, Private Jet & Yacht",
    subtitle: "Official Service",
    desc: "Bespoke travel arrangements including luxury chauffeur transfers, aviation bookings, and yacht coordination.",
    color: "#7dd3fc",
    glow: "rgba(125,211,252,0.22)",
  },
  {
    icon: Building2,
    title: "Property Management & Viewing",
    subtitle: "Official Service",
    desc: "Comprehensive management covering maintenance, yield optimization, and exclusive private showflat viewings.",
    color: "#34d399",
    glow: "rgba(52, 211, 153,0.28)",
  },
];

const extraServices = [
  { icon: ConciergeBell, title: "24/7 Concierge Desk", desc: "Round-the-clock personal concierge - restaurant reservations, event tickets and exclusive access." },
  { icon: Shield, title: "Multi-Tier Security", desc: "Advanced CCTV, card-access and on-site security personnel providing absolute resident safety." },
  { icon: Home, title: "Semi-Furnished Units", desc: "Every residence is delivered semi-furnished with premium fittings, ready for your personal touch." },
  { icon: Car, title: "Valet & Drop-off", desc: "Designer drop-off portico with dedicated valet parking for residents and guests." },
  { icon: Eye, title: "Private Viewings", desc: "After-hours showflat viewings arranged by appointment through the dedicated concierge team." },
  { icon: Star, title: "Pavilion Mall Link", desc: "Seamless connection to Pavilion Lifestyle Mall - over 1 million sq.ft. of retail." },
];

// Project facts verified from PDH
const projectFacts = [
  { label: "Developer", value: "Impian Ekspresi Sdn Bhd", sub: "Under Pavilion Group" },
  { label: "Tenure", value: "Freehold", sub: "Fully secure holding" },
  { label: "Completion", value: "Phase 1: 2025", sub: "Phase 2 in 2026" },
  { label: "Components", value: "Integrated Hub", sub: "Residences, Corporate, Mall" },
];

const stats = [
  { value: "1,314", label: "Luxury Residences" },
  { value: "9", label: "Corporate Towers" },
  { value: "1M+", label: "sq.ft. Retail Mall" },
  { value: "15.9", label: "Acres Total Area" },
];

export default function Concierge() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeExtra, setActiveExtra] = useState<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % bgSlides.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const goTo = (i: number) => { setCurrent(i); setPaused(true); setTimeout(() => setPaused(false), 9000); };
  const prev = () => goTo((current - 1 + bgSlides.length) % bgSlides.length);
  const next = () => goTo((current + 1) % bgSlides.length);

  return (
    <section id="concierge" className="relative min-h-screen overflow-hidden bg-[#040906]">

      {/* BG Slider */}
      {bgSlides.map((s, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          animate={{ opacity: i === current ? 1 : 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        >
          <Image
            src={s.src}
            alt={s.label}
            fill
            sizes="100vw"
            priority={i === 0}
            className="object-cover kb-zoom-bg"
            style={{ filter: "brightness(0.35) saturate(0.8)" }}
          />
        </motion.div>
      ))}
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/98 via-black/78 to-black/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/55" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(52, 211, 153,1) 0%, transparent 70%)" }}
      />

      {/* BG Controls */}
      <div className="absolute bottom-4 sm:bottom-10 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 flex flex-col items-center sm:items-end gap-2 z-20">
        <div className="flex items-center gap-2">
          <button onClick={prev} className="slider-arrow w-9 h-9"><ChevronLeft className="w-3.5 h-3.5" /></button>
          <div className="flex gap-1.5">
            {bgSlides.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} className={`slider-dot ${i === current ? "active" : ""}`} />
            ))}
          </div>
          <button onClick={next} className="slider-arrow w-9 h-9"><ChevronRight className="w-3.5 h-3.5" /></button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[10px] text-white/30 italic text-right"
          >
            {bgSlides[current].label}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-16 pb-32 sm:pt-28 sm:pb-32">

        {/* Header HUD */}
        <div className="mb-14 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 text-[#34d399] font-sans text-[10px] uppercase tracking-[0.4em] font-bold mb-6 shadow-[0_0_15px_rgba(52,211,153,0.15)] backdrop-blur-md"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
            Pavilion Group &middot; White-Glove Living
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl font-heading font-light text-white leading-tight drop-shadow-2xl"
          >
            Bespoke <em className="italic font-light text-white/90">Lifestyle</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/60 font-sans font-light text-sm sm:text-[15px] leading-relaxed max-w-2xl mt-6 mx-auto"
          >
            Pavilion Damansara Heights, developed by <strong className="text-[#34d399] font-semibold">Impian Ekspresi Sdn Bhd</strong>,
            delivers an unrivalled suite of bespoke concierge services for residents who expect nothing less than extraordinary.
          </motion.p>
        </div>

        {/* Floating HUD Grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">

          {/* Left Column - Services */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Primary Services Block */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative p-6 sm:p-8 rounded-2xl bg-[#080d0a]/90 border border-[#34d399]/40 backdrop-blur-xl shadow-2xl overflow-hidden group hover:border-[#34d399]/80 transition-colors duration-500"
            >
              <div className="absolute top-0 left-0 w-24 h-[1px] bg-gradient-to-r from-[#34d399] to-transparent" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#34d399]/60 rounded-tr-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="text-[9px] font-sans uppercase tracking-[0.4em] text-[#34d399] font-bold mb-6 flex items-center gap-2">
                Official Pavilion Services
              </div>

              <div className="flex flex-col gap-4">
                {officialServices.map((svc, i) => (
                  <div key={svc.title} className="group relative overflow-hidden rounded-xl bg-black border border-white/5 hover:border-[#34d399]/40 hover:bg-white/[0.02] transition-all duration-500 p-5 flex items-start gap-5 cursor-default">
                    {/* Hover Glow Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#34d399]/0 via-[#34d399]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative z-10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-white/5 to-transparent border border-white/10 group-hover:border-[#34d399]/50 transition-all duration-500 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(52,211,153,0.2)]">
                      <svc.icon className="w-5 h-5 text-white/50 group-hover:text-[#34d399] transition-colors duration-500" strokeWidth={1.5} />
                    </div>

                    <div className="relative z-10 flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[15px] sm:text-[16px] font-heading font-medium tracking-wide text-white group-hover:text-[#34d399] transition-colors">{svc.title}</span>
                      </div>
                      <p className="text-[13px] font-sans font-light text-white/70 group-hover:text-white/90 leading-relaxed transition-colors">{svc.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Extra Services Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {extraServices.map((svc, i) => (
                <div key={svc.title} className="group relative p-5 rounded-xl border border-[#34d399]/20 bg-[#0a0f0d] hover:border-[#34d399]/60 hover:bg-[#34d399]/10 transition-all duration-500 cursor-default flex flex-col items-center text-center shadow-md hover:shadow-[0_0_15px_rgba(52,211,153,0.15)]">
                  <svc.icon className="w-7 h-7 text-[#34d399]/60 group-hover:text-[#34d399] mb-3 transition-colors duration-500" strokeWidth={1.5} />
                  <div className="text-[12px] font-sans uppercase tracking-[0.1em] font-medium text-white/90 group-hover:text-white mb-2">{svc.title}</div>
                  <div className="text-[11px] font-sans font-light text-white/60 group-hover:text-white/80 leading-relaxed">{svc.desc}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Data & CTAs Phase */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">

            {/* Core Project Data HUD */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative p-6 sm:p-8 rounded-2xl bg-[#080d0a]/90 border border-[#34d399]/40 backdrop-blur-xl shadow-2xl overflow-hidden group hover:border-[#34d399]/80 transition-colors duration-500"
            >
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#34d399]/60 rounded-tr-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="text-[9px] font-sans uppercase tracking-[0.4em] text-[#34d399] font-bold mb-6 flex items-center gap-2">
                <Building2 className="w-3 h-3" /> Core Statistics
              </div>

              {/* Minimal Stats Strip */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col border-l border-white/10 pl-3">
                    <span className="text-2xl sm:text-3xl font-heading font-light text-white mb-1 drop-shadow-md">{s.value}</span>
                    <span className="text-[8px] font-sans uppercase tracking-[0.2em] text-[#34d399]/80 font-semibold">{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

              {/* Data Table */}
              <div className="flex flex-col gap-3">
                {projectFacts.map((f, i) => (
                  <div key={f.label} className="flex items-center justify-between group/row p-2 rounded-lg hover:bg-[#34d399]/5 transition-colors border border-transparent hover:border-[#34d399]/20">
                    <span className="text-[10px] font-sans uppercase tracking-[0.3em] font-bold text-white/50 group-hover/row:text-[#34d399] transition-colors">{f.label}</span>
                    <div className="h-[1px] flex-1 mx-4 border-b border-dashed border-[#34d399]/20 group-hover/row:border-[#34d399]/60 transition-colors" />
                    <span className="text-[12px] font-sans font-medium tracking-wide text-white text-right">{f.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Premium Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex-1 flex flex-col justify-center p-6 sm:p-8 rounded-2xl bg-[#080d0a]/90 border border-[#34d399]/30 backdrop-blur-xl shadow-lg hover:border-[#34d399]/60 transition-colors duration-500"
            >
              <ul className="flex flex-col gap-3">
                {[
                  "Semi-furnished luxury residences",
                  "Integrated directly with Pavilion Lifestyle Mall",
                  "Seamless access to Damansara Heights MRT",
                  "Freehold title in Kuala Lumpur's most affluent address",
                  "Handover for Phase 1 starting early 2025",
                ].map((h) => (
                  <li key={h} className="flex items-start gap-3 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#34d399]/20 group-hover:bg-[#34d399] mt-1.5 transition-colors duration-500 shadow-[0_0_5px_rgba(52,211,153,0.5)]" />
                    <span className="text-[11px] font-sans font-light text-white/60 leading-relaxed group-hover:text-white/90 transition-colors">{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mt-auto pt-4"
            >
              <a href="#contact" className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#34d399]/10 border border-[#34d399]/40 text-[#34d399] text-[10px] uppercase font-sans tracking-[0.2em] font-bold hover:bg-[#34d399] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(52,211,153,0.1)] hover:shadow-[0_0_25px_rgba(52,211,153,0.3)]">
                <ConciergeBell className="w-3.5 h-3.5" /> Book Viewing
              </a>
              <a href="https://api.whatsapp.com/send?phone=601115223700" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-black border border-white/10 text-white/80 text-[10px] uppercase font-sans tracking-[0.2em] font-bold hover:border-[#34d399]/50 hover:text-white transition-all duration-300">
                <Anchor className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#34d399]/30 to-transparent" />
    </section>
  );
}