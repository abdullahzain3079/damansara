"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  Waves, Dumbbell, TreePine, Gamepad2, Wind, Sun, Coffee,
  ChevronLeft, ChevronRight, CheckCircle, Flame, Star, Users
} from "lucide-react";

/* ── Levels data ─────────────────────────────────────── */
const levels = [
  {
    id: "AQUA",
    level: "Aquatic Oasis",
    headline: "Resort-Style Pools",
    tagline: "Dive into Tranquility",
    description:
      "Experience a collection of pristine aquatic facilities designed for relaxation and vitality. Featuring a Lap Pool for fitness, a Children's Pool for family fun, a Heated Lap Pool for evening swims, and a soothing Jacuzzi under the stars.",
    image: "/page_9_img_1.jpeg",
    bgImage: "/page_9_img_1.jpeg",
    stat: "4",
    statLabel: "Aquatic Zones",
    accent: "#06b6d4",
    features: ["Lap Pool", "Children's Pool", "Heated Lap Pool", "Jacuzzi", "Sun Deck Cabanas", "Poolside Lounge"],
    icon: Waves,
  },
  {
    id: "WELL",
    level: "Fitness & Wellness",
    headline: "Holistic Health Centre",
    tagline: "Rejuvenate Mind and Body",
    description:
      "A comprehensive wellness sanctuary equipped for your daily health rituals. Elevate your routine in our state-of-the-art Gym and Yoga Room, then unwind in the Sauna or Steam Room, or take a peaceful stroll along the Wellness Trail.",
    image: "/page_10_img_2.jpeg",
    bgImage: "/page_10_img_2.jpeg",
    stat: "5+",
    statLabel: "Wellness Spaces",
    accent: "#10b981",
    features: ["Fully-Equipped Gym", "Yoga Room", "Sauna & Steam Room", "Wellness Trail", "Meditation Zones", "Fitness Deck"],
    icon: Dumbbell,
  },
  {
    id: "REC",
    level: "Recreation Hub",
    headline: "Curated Entertainment",
    tagline: "Gather, Play, and Celebrate",
    description:
      "Exclusive indoor spaces tailored for leisure and social interactions. Whether hosting guests in the elegant Function and Pre-function Rooms, unwinding with a book in the Library, or enjoying the Game Room, every moment is elevated.",
    image: "/page_11_img_1.jpeg",
    bgImage: "/page_12_img_1.jpeg",
    stat: "Elite",
    statLabel: "Social Lounges",
    accent: "#f59e0b",
    features: ["Function Room", "Pre-function Room", "Library Gallery", "Game Room", "Private Lounges", "Reading Nooks"],
    icon: Gamepad2,
  },
  {
    id: "EXT",
    level: "Outdoor & Convenience",
    headline: "Elevated Living",
    tagline: "Seamless Daily Convenience",
    description:
      "Lush outdoor landscapes meet everyday practicality. Enjoy the sprawling Sky Terrace, Garden Lawn, Outdoor Lounge, and Grill Kitchen for alfresco dining. Seamless conveniences include a Day Care, Laundrette, and Prayer Room.",
    image: "/page_13_img_1.jpeg",
    bgImage: "/page_14_img_1.jpeg",
    stat: "Seamless",
    statLabel: "Lifestyle Integration",
    accent: "#84cc16",
    features: ["Sky Terrace", "Garden Lawn & BBQ", "Grill Kitchen", "Day Care Center", "Laundrette", "Prayer Room"],
    icon: TreePine,
  },
];

/* ── Strip images ────────────────────────────────────── */
const stripImages = [
  "/page_9_img_1.jpeg",
  "/page_8_img_1.jpeg",
  "/page_10_img_2.jpeg",
  "/page_11_img_1.jpeg",
  "/page_12_img_1.jpeg",
  "/page_14_img_1.jpeg",
  "/page_9_img_1.jpeg",
  "/page_13_img_1.jpeg",
];

export default function Facilities() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = levels[activeIdx];

  /* Auto-advance levels */
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActiveIdx((i) => (i + 1) % levels.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const selectLevel = (i: number) => { setActiveIdx(i); setPaused(true); setTimeout(() => setPaused(false), 10000); };

  return (
    <section id="facilities" ref={sectionRef} className="relative min-h-screen overflow-hidden bg-black">

      {/* Full-bleed background per level */}
      {levels.map((l, i) => (
        <motion.div
          key={l.id}
          className="absolute inset-0"
          animate={{ opacity: i === activeIdx ? 1 : 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <Image src={l.bgImage} alt={l.headline} fill sizes="100vw" priority={i === 0} className="object-cover kb-zoom-bg" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/96 via-black/80 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 py-16 sm:py-28">

        {/* Section heading */}
        <div className="mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            className="text-[#34d399] font-sans text-[10px] uppercase tracking-[0.4em] font-semibold flex items-center gap-3 mb-5"
          >
            <Star className="w-3.5 h-3.5" />
            World-Class Lifestyle Amenities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl font-heading font-normal text-white leading-tight drop-shadow-lg"
          >
            Sky-High <em className="italic font-light text-white/90">Facilities</em>
            <br /><span className="platinum-gradient-text uppercase font-medium tracking-wide">Like No Other</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ transformOrigin: "left center" }}
            className="section-divider mt-4"
          />
        </div>

        {/* Glassmorphic Level Navigation Bar */}
        <div className="flex items-center gap-6 mb-8 lg:mb-12 border-b border-white/10 pb-4 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {levels.map((l, i) => (
            <button
              key={l.id}
              onClick={() => selectLevel(i)}
              className={`relative pb-3 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-sans font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-2 ${i === activeIdx ? "text-[#34d399] drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" : "text-white/40 hover:text-white/80"}`}
            >
              <l.icon className={`w-3.5 h-3.5 transition-colors duration-300 ${i === activeIdx ? "text-[#34d399]" : "text-white/30"}`} strokeWidth={i === activeIdx ? 2 : 1.5} />
              <span className={`transition-opacity duration-300 ${i === activeIdx ? "opacity-100" : "opacity-0 hidden sm:inline-block sm:opacity-50"}`}>//</span>
              {l.headline.split(" ").slice(0, 2).join(" ")}
              {i === activeIdx && (
                <motion.div layoutId="fac-tab-glow" className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#34d399] shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              )}
            </button>
          ))}
        </div>

        {/* Main content area — Cinematic Framed Layout */}
        <div className="flex-1 grid lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">

          {/* Left — Details Panel (Glassmorphic HUD) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: 50, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#050505]/90 to-black/80 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden"
              >
                {/* HUD Decoration Lines */}
                <div className="absolute top-0 left-0 w-24 h-[1px] bg-gradient-to-r from-[#34d399]/80 to-transparent" />
                <div className="absolute top-0 left-0 w-[1px] h-24 bg-gradient-to-b from-[#34d399]/80 to-transparent" />

                {/* Level badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm mb-6 text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-sans font-bold border border-[#34d399]/40 text-[#34d399] bg-[#34d399]/10 shadow-[0_0_15px_rgba(52,211,153,0.15)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
                  {active.level}
                </div>

                <h3 className="text-4xl sm:text-5xl lg:text-5xl font-heading font-light text-white mb-2 leading-tight drop-shadow-md">
                  {active.headline}
                </h3>
                <div className="text-[#34d399]/80 text-[11px] uppercase tracking-[0.2em] mb-6 font-sans font-semibold">{active.tagline}</div>

                <p className="text-white/60 leading-relaxed mb-8 text-sm sm:text-base font-light font-sans">
                  {active.description}
                </p>

                {/* Features grid - Minimalist Text */}
                <div className="grid grid-cols-2 gap-x-2 gap-y-4 mb-8">
                  {active.features.map((f, i) => (
                    <motion.div
                      key={f}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      className="flex items-center gap-2.5 group cursor-default"
                    >
                      <div className="w-1.5 h-1.5 rounded-sm border border-[#34d399]/50 group-hover:bg-[#34d399] transition-all duration-300 transform group-hover:rotate-45" />
                      <span className="text-[11px] font-sans text-white/50 group-hover:text-white/90 uppercase tracking-widest transition-colors">{f}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Big stat - Neon Box */}
                <div className="flex items-center justify-between p-5 rounded-xl bg-black border border-white/5 relative group hover:border-[#34d399]/30 transition-colors duration-500 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#34d399]/0 via-[#34d399]/5 to-[#34d399]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <div className="relative z-10 flex flex-col">
                    <div className="text-[9px] font-sans uppercase tracking-[0.3em] text-[#34d399]/60 font-medium mb-1">{active.statLabel}</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-heading font-normal text-white drop-shadow-lg leading-none">{active.stat}</span>
                    </div>
                  </div>

                  <div className="relative z-10 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#34d399]/50 group-hover:bg-[#34d399]/10 transition-all duration-500 transform group-hover:scale-110">
                    <active.icon className="w-5 h-5 text-white/40 group-hover:text-[#34d399] transition-colors duration-500" strokeWidth={1.5} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right — Cinematic Image Display */}
          <div className="lg:col-span-7 relative flex items-center h-full min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${active.id}`}
                initial={{ opacity: 0, scale: 0.9, filter: "brightness(0.5) blur(20px)" }}
                animate={{ opacity: 1, scale: 1, filter: "brightness(1) blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "brightness(2) blur(10px)" }}
                transition={{ duration: 1.2, ease: [0.25, 1, 0.35, 1] }}
                className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
              >
                {/* HUD Corner Accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#34d399]/50 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#34d399]/50 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <Image src={active.image} alt={active.headline} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover transition-transform duration-[3s] ease-out group-hover:scale-110 mix-blend-luminosity hover:mix-blend-normal" />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent opacity-60" />

                <div className="absolute bottom-6 left-6 z-20">
                  <div className="text-[10px] font-sans uppercase tracking-[0.4em] font-bold text-[#34d399] bg-black/60 px-3 py-1.5 rounded-full border border-[#34d399]/30 backdrop-blur-md inline-block shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                    Zone // {active.id}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Image strip - Cyberpunk Border Style */}
        <div className="mt-12 overflow-hidden border-t border-b border-white/5 bg-black/30 py-4 backdrop-blur-sm relative">
          <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10" />
          <div className="flex gap-4" style={{ animation: "marquee 40s linear infinite", width: "max-content", willChange: "transform" }}>
            {[...stripImages, ...stripImages].map((src, i) => (
              <div key={i} className="relative w-24 h-16 sm:w-40 sm:h-24 rounded-lg overflow-hidden flex-shrink-0 border border-white/10 group">
                <div className="absolute inset-0 bg-[#34d399]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay" />
                <Image src={src} alt="" fill sizes="(max-width: 768px) 96px, 160px" className="object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale group-hover:grayscale-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#34d399]/30 to-transparent" />
    </section>
  );
}
