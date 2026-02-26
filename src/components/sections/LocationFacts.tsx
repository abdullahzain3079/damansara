"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useInView as useInViewRIO } from "react-intersection-observer";
import {
  MapPin, Train, ShoppingBag, Building2, Landmark, Plane, Car,
  ArrowRight, ChevronLeft, ChevronRight, Star, Globe, Wifi,
  TrendingUp, Eye, Navigation
} from "lucide-react";

/* ── Slide images ─────────────────────────────────────── */
const slides = [
  {
    src: "/page_10_img_2.jpeg",
    headline: "The Epicentre of KL",
    sub: "Jalan Damanlela, Damansara Heights",
  },
  {
    src: "/page_17_img_1.jpeg",
    headline: "Integrated Lifestyle",
    sub: "Directly connected to Pavilion Lifestyle Mall",
  },
  {
    src: "/page_18_img_1.jpeg",
    headline: "Connected to Everything",
    sub: "Pavilion Damansara Heights MRT — Seamless transit",
  },
  {
    src: "/page_6_img_1.jpeg",
    headline: "Damansara Heights Landmark",
    sub: "Where luxury living meets world-class convenience",
  },
  {
    src: "/page_7_img_1.jpeg",
    headline: "KL's Most Coveted Address",
    sub: "15.92 acres of integrated premium lifestyle",
  },
];

/* ── Quick Facts ─────────────────────────────────────── */
const facts = [
  { value: "15.92", label: "Acres Total", icon: Building2 },
  { value: "1,314", label: "Residences", icon: Landmark },
  { value: "1M sqft", label: "Retail Mall", icon: ShoppingBag },
  { value: "9", label: "Corp Towers", icon: TrendingUp },
  { value: "Phase 1", label: "Ready", icon: Star },
  { value: "Freehold", label: "Tenure", icon: Wifi },
];

/* ── Connectivity ────────────────────────────────────── */
const connectivity = [
  { name: "Pavilion Lifestyle Mall", detail: "Over 1 million sqft of luxury retail", icon: ShoppingBag, highlight: true },
  { name: "Pavilion Damansara Heights MRT", detail: "Seamlessly connected to development", icon: Train, highlight: true },
  { name: "KL Sentral", detail: "2 stations away via MRT", icon: Train, highlight: false },
  { name: "KLCC Twin Towers", detail: "5 stations away via MRT", icon: Building2, highlight: false },
  { name: "Bukit Bintang / Pavilion KL", detail: "Direct connectivity via MRT line", icon: Landmark, highlight: false },
  { name: "KL International Airport", detail: "Transfer via KL Sentral KLIA Ekspres", icon: Plane, highlight: false },
  { name: "SPRINT Highway", detail: "Immediate highway access", icon: Car, highlight: false },
  { name: "Bangsar & Mont Kiara", detail: "Minutes away from affluent neighborhoods", icon: Star, highlight: false },
];

/* ── Full-bleed BG Slider ────────────────────────────── */
function BgSlider({ current, slides }: { current: number; slides: { src: string; headline: string; sub: string }[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {slides.map((s, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: i === current ? 1 : 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <Image
            src={s.src}
            alt={s.headline}
            fill
            sizes="100vw"
            priority={i === 0}
            className="object-cover kb-zoom-bg"
          />
        </motion.div>
      ))}
      {/* Deep navy gradient overlay — left-heavy for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      {/* Gold shimmer line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#34d399]/60 to-transparent" />
    </div>
  );
}

/* ── Animated counter ────────────────────────────────── */
function StatItem({ value, label, icon: Icon, delay }: { value: string; label: string; icon: React.ElementType; delay: number }) {
  const { ref, inView } = useInViewRIO({ triggerOnce: true, threshold: 0.3 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col justify-between p-5 border-l border-white/10 hover:border-[#34d399]/60 hover:bg-gradient-to-r from-[#34d399]/5 to-transparent transition-all duration-500"
    >
      {/* Prominent Glowing Icon */}
      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#34d399]/10 border border-[#34d399]/40 mb-5 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.4)] group-hover:bg-[#34d399]/20 transition-all duration-500">
        <Icon className="w-6 h-6 text-[#34d399] group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
      </div>
      <div>
        <div className="text-3xl sm:text-4xl font-heading font-medium text-white stat-number leading-none mb-2 drop-shadow-lg">{value}</div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#34d399]/80 group-hover:text-[#34d399] transition-colors font-bold font-sans">{label}</div>
      </div>
    </motion.div>
  );
}

export default function LocationFacts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { ref: statsRef, inView: statsInView } = useInViewRIO({ triggerOnce: true, threshold: 0.1 });

  /* Auto-advance slider */
  useEffect(() => {
    if (isPaused) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [isPaused]);

  const goTo = (i: number) => { setCurrent(i); setIsPaused(true); setTimeout(() => setIsPaused(false), 8000); };
  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  return (
    <section id="location" ref={sectionRef} className="relative min-h-screen overflow-hidden bg-black">
      <BgSlider current={current} slides={slides} />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-20 sm:pt-28 pb-8 sm:pb-12 grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">

          {/* LEFT — Hero text + slide info */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, filter: "blur(10px)", x: -20 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#34d399] font-sans text-[10px] uppercase tracking-[0.3em] font-semibold flex items-center gap-3 mb-6"
            >
              <Navigation className="w-3.5 h-3.5" />
              Prime Location — Damansara Heights, KL
            </motion.div>

            {/* Slide headline */}
            <div className="overflow-hidden mb-3">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={current}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-heading font-normal text-white leading-[1.1] tracking-tight drop-shadow-xl"
                >
                  {slides[current].headline.split(" ").map((w, i) =>
                    i === slides[current].headline.split(" ").length - 1 ? (
                      <span key={i} className="platinum-gradient-text italic font-light">{w} </span>
                    ) : <span key={i}>{w} </span>
                  )}
                </motion.h1>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={`sub-${current}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="text-white/70 text-base md:text-lg mb-8 font-sans font-light tracking-wide max-w-lg"
              >
                {slides[current].sub}
              </motion.p>
            </AnimatePresence>

            {/* Slide progress bar */}
            <div className="flex items-center gap-3 mb-10">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`slider-dot transition-all duration-500 ${i === current ? "active w-8" : "w-3"}`}
                />
              ))}
              <div className="ml-auto flex gap-2">
                <button onClick={prev} className="slider-arrow"><ChevronLeft className="w-4 h-4" /></button>
                <button onClick={next} className="slider-arrow"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>

            {/* Connectivity Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 sm:mt-12"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#34d399]/80 to-transparent" />
                <div className="text-[10px] uppercase tracking-[0.4em] text-[#34d399] font-bold font-sans">Strategic Connectivity</div>
              </div>

              <div className="relative pl-6 border-l border-white/10 space-y-6">
                {connectivity.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                    className="relative group cursor-default"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute -left-[29px] top-1.5 w-[7px] h-[7px] rounded-full bg-black border border-white/30 group-hover:border-[#34d399] group-hover:bg-[#34d399] transition-all duration-500 shadow-[0_0_0_rgba(52,211,153,0)] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.8)]" />

                    <div className="flex gap-4 sm:gap-5 items-start">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.02] border border-white/[0.05] group-hover:border-[#34d399]/30 group-hover:bg-[#34d399]/5 transition-all duration-500 shrink-0">
                        <item.icon className={`w-4 h-4 ${item.highlight ? "text-[#34d399]" : "text-white/40"} group-hover:text-[#34d399] transition-colors`} strokeWidth={1.5} />
                      </div>

                      <div>
                        <div className={`text-sm tracking-wide font-medium font-sans ${item.highlight ? "text-white" : "text-white/80"} group-hover:text-white transition-colors duration-300`}>{item.name}</div>
                        <div className="text-[11px] font-sans tracking-wide text-white/40 mt-1 max-w-xs leading-relaxed group-hover:text-white/60 transition-colors duration-300">{item.detail}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Big stats grid + map CTA */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Project title card */}
            <div className="group relative p-8 sm:p-10 bg-gradient-to-br from-[#02130a] to-[#000000] border border-[#34d399]/40 hover:border-[#34d399] rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(52,211,153,0.15)] hover:shadow-[0_0_40px_rgba(52,211,153,0.4)] transition-all duration-700">
              {/* Massive background watermark icon */}
              <Building2 className="absolute -bottom-10 -right-10 w-64 h-64 text-[#34d399]/[0.05] group-hover:text-[#34d399]/[0.1] transition-colors duration-700 transform -rotate-12 group-hover:scale-110" strokeWidth={0.5} />

              {/* Subtle top glow line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#34d399] to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />

              <div className="relative z-10 flex flex-col items-start gap-5">
                <div className="px-3 py-1 rounded-full border border-[#34d399]/50 bg-[#34d399]/10 text-[10px] font-sans uppercase tracking-[0.3em] text-[#34d399] font-bold backdrop-blur-md shadow-[0_0_10px_rgba(52,211,153,0.2)]">
                  Pavilion Group
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl font-heading font-medium text-white group-hover:text-white tracking-tight mb-2 drop-shadow-md">Pavilion Damansara Heights</h3>
                  <p className="text-[#34d399]/80 font-sans text-xs tracking-widest uppercase font-semibold">Impian Ekspresi Sdn Bhd</p>
                </div>

                <p className="text-gray-200 font-sans text-sm leading-relaxed font-light max-w-sm mt-2">
                  A 15.92-acre freehold integrated development at the heart of Damansara Heights — seamlessly connected to the Pavilion Lifestyle Mall and MRT network.
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {["Freehold", "Mall Access", "MRT Linked", "Premium Living"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-[#34d399]/10 border border-[#34d399]/30 rounded-full text-[11px] text-[#e2e8f0] font-sans uppercase tracking-[0.1em] group-hover:border-[#34d399]/60 group-hover:text-white group-hover:bg-[#34d399]/20 transition-all duration-300">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div ref={statsRef} className="pt-8 mb-4">
              <div className="text-[10px] font-sans uppercase tracking-[0.4em] text-[#34d399]/70 mb-8 font-semibold">Project Highlights</div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-12">
                {facts.map((f, i) => (
                  <StatItem key={f.label} {...f} delay={0.08 * i} />
                ))}
              </div>
            </div>

            {/* Map CTA & View CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <motion.a
                href="https://maps.google.com/?q=Pavilion+Damansara+Heights"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-[1.2] group relative p-5 bg-black border border-white/10 hover:border-[#34d399]/40 rounded-xl flex items-center gap-4 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#34d399]/0 via-[#34d399]/5 to-[#34d399]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#34d399]/10 group-hover:border-[#34d399]/30 transition-all duration-500">
                  <MapPin className="w-4 h-4 text-white/50 group-hover:text-[#34d399]" strokeWidth={1.5} />
                </div>
                <div className="flex-1 font-sans relative z-10">
                  <div className="text-white/90 font-medium text-sm tracking-wide group-hover:text-white transition-colors">Jalan Damanlela</div>
                  <div className="text-white/40 text-[10px] tracking-widest uppercase mt-0.5 group-hover:text-[#34d399]/80 transition-colors">Open in Maps</div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-[#34d399] group-hover:translate-x-1 transition-all duration-300 relative z-10" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 group relative p-5 bg-[#34d399] border border-[#34d399] rounded-xl flex items-center justify-center gap-3 transition-all duration-500 overflow-hidden shadow-[0_0_20px_rgba(52,211,153,0.15)] hover:shadow-[0_0_40px_rgba(52,211,153,0.3)]"
              >
                <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 group-hover:animate-[shine-sweep_1.5s_ease-in-out_infinite]" />
                <Eye className="w-4 h-4 text-black relative z-10" strokeWidth={2} />
                <span className="text-black font-sans font-bold text-[11px] uppercase tracking-[0.2em] relative z-10">Enquire</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Slide counter */}
        <div className="relative z-20 text-center pb-8">
          <div className="inline-flex items-center gap-2 text-xs text-white/30 font-sans tracking-widest font-medium">
            <span className="text-[#34d399]">{String(current + 1).padStart(2, "0")}</span>
            <span>/</span>
            <span>{String(slides.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
