"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const HERO_IMAGES = [
  "/pdh/(feb_2026)_pdh_rc_ro_p1_img3.jpeg",
  "/pdh/ct10_e-broucher__p3_img1.jpeg",
  "/pdh/pdh_overview_(luxury_p3_img1.jpeg",
];

/* ── Marquee Text Strip ───────────────────────────────── */
function MarqueeStrip() {
  const items = [
    "FREEHOLD", "15.92 ACRES", "3 RESIDENTIAL TOWERS", "1M SQFT MALL",
    "DAMANSARA HEIGHTS", "MRT CONNECTED", "SEMI-FURNISHED", "PHASE 1 READY",
    "9 CORPORATE TOWERS", "BEVERLY HILLS OF KL",
  ];
  return (
    <div className="absolute bottom-6 sm:bottom-10 left-0 w-full z-30 overflow-hidden pointer-events-none">
      <div className="marquee-track flex whitespace-nowrap gap-10" style={{ willChange: "transform" }}>
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="text-[8px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.35em] text-white/80 font-sans font-semibold flex items-center gap-6 sm:gap-10">
            {item} <span className="w-1.5 h-1.5 rotate-45 bg-[#C49A38] inline-block shadow-[0_0_6px_rgba(196,154,56,0.8)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Main Hero Component ──────────────────────────────── */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative w-full h-[100dvh] bg-[#2A1F10] flex items-center justify-center overflow-hidden">
      {/* Cinematic Frame Container */}
      <motion.div
        style={{ scale: useTransform(scrollYProgress, [0, 1], [1, 1.1]) }}
        className="absolute inset-0 w-full h-full overflow-hidden"
      >
        {/* ▸ Background Image Slider */}
        <div className="absolute inset-0 z-0">
          {/* Static fallback */}
          <div className="absolute inset-0 z-0">
            <Image src={HERO_IMAGES[0]} alt="Background Fallback" fill priority sizes="100vw" className="object-cover opacity-60" />
          </div>
          <AnimatePresence>
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 2 } }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="absolute inset-0 z-10"
            >
              <Image
                src={HERO_IMAGES[currentImageIndex]}
                alt="Pavilion Damansara Heights"
                fill
                priority
                sizes="100vw"
                className="object-cover"
                style={{ filter: "brightness(0.65)" }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Light overlays — just enough for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1208]/35 via-[#1A1208]/5 to-[#1A1208]/50 z-20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1208]/20 via-transparent to-[#1A1208]/15 z-20 pointer-events-none" />
        </div>

        {/* ▸ Main Content Overlay */}
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none">
          <motion.div
            style={{ y: textY, opacity: heroOpacity }}
            className="w-full max-w-7xl px-4 relative z-50 mx-auto text-center"
          >
            {/* Top tagline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center gap-4 mb-6 sm:mb-8"
            >
              <div className="w-8 sm:w-10 md:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#C49A38]" />
              <span className="text-[#C49A38] font-sans text-[8px] sm:text-[11px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold drop-shadow-[0_2px_8px_rgba(196,154,56,0.5)]">
                The Beverly Hills of KL
              </span>
              <div className="w-8 sm:w-10 md:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#C49A38]" />
            </motion.div>

            {/* ═══ THE HEADLINE STACK ═══ */}
            <div className="flex flex-col items-center">

              {/* PAVILION — elegant serif (Playfair Display), white with gold text-shadow */}
              <motion.div
                initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1
                  className="font-heading text-[11vw] sm:text-[6rem] md:text-[7.5rem] lg:text-[9rem] font-light text-white uppercase leading-[0.85] tracking-[0.08em] sm:tracking-[0.15em]"
                  style={{
                    textShadow: "0 0 80px rgba(196,154,56,0.3), 0 4px 30px rgba(0,0,0,0.7), 0 2px 10px rgba(0,0,0,0.5)",
                  }}
                >
                  Pavilion
                </h1>
              </motion.div>

              {/* DAMANSARA — bold sans (Montserrat), shimmering gold gradient */}
              <motion.div
                initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative mt-0 sm:-mt-2"
              >
                <span
                  className="block font-sans text-[11vw] sm:text-[6rem] md:text-[7.5rem] lg:text-[9rem] font-black uppercase leading-[0.85] tracking-[-0.02em] platinum-gradient-text"
                  style={{
                    filter: "drop-shadow(0 0 50px rgba(196,154,56,0.5)) drop-shadow(0 4px 15px rgba(0,0,0,0.4))",
                  }}
                >
                  Damansara
                </span>
                {/* Gold glow line underneath */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.5, delay: 2, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto w-48 sm:w-80 h-[2px] mt-2 sm:mt-4 origin-center"
                  style={{
                    background: "linear-gradient(90deg, transparent 0%, #C49A38 30%, #D4AF5C 50%, #C49A38 70%, transparent 100%)",
                    boxShadow: "0 0 15px rgba(196,154,56,0.6), 0 0 30px rgba(196,154,56,0.3)",
                  }}
                />
              </motion.div>

              {/* HEIGHTS — wide-tracked gold caps with decorative lines */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center gap-4 sm:gap-6 mt-4 sm:mt-6"
              >
                <div className="w-6 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-[#C49A38]/60" />
                <span
                  className="font-sans text-[10px] sm:text-[18px] md:text-[20px] uppercase tracking-[0.5em] sm:tracking-[1em] font-bold"
                  style={{
                    background: "linear-gradient(135deg, #C49A38 0%, #D4AF5C 40%, #E8C66A 60%, #C49A38 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 2px 8px rgba(196,154,56,0.4))",
                  }}
                >
                  Heights
                </span>
                <div className="w-6 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-[#C49A38]/60" />
              </motion.div>
            </div>

            {/* Sub-tagline with decorative dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 2.2 }}
              className="mt-6 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4"
            >
              <span className="text-white/50 font-sans text-[8px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] font-medium">Freehold Luxury</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-[#C49A38] shadow-[0_0_6px_rgba(196,154,56,0.8)]" />
              <span className="text-white/50 font-sans text-[8px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] font-medium">Damansara Heights</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-[#C49A38] shadow-[0_0_6px_rgba(196,154,56,0.8)]" />
              <span className="text-white/50 font-sans text-[8px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] font-medium">MRT Connected</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Marquee Inside Frame */}
        <MarqueeStrip />

        {/* Slide indicator dots */}
        <div className="absolute bottom-6 right-8 z-30 hidden sm:flex gap-2 items-center">
          {HERO_IMAGES.map((_, i) => (
            <div
              key={i}
              className={`rounded-full transition-all duration-500 ${i === currentImageIndex ? "w-6 h-1.5 bg-[#C49A38] shadow-[0_0_8px_rgba(196,154,56,0.6)]" : "w-1.5 h-1.5 bg-white/30"}`}
            />
          ))}
        </div>

      </motion.div>
    </section>
  );
}
