"use client";

import { motion, useScroll, useTransform, useMotionValue, AnimatePresence } from "framer-motion";
import { useRef, useState, MouseEvent, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Building2, Gem, MapPin, ArrowRight, ArrowDown, Star, ArrowUpRight } from "lucide-react";

const HERO_IMAGES = [
  "/page_3_img_1.jpeg",
  "/page_4_img_1.jpeg",
  "/page_6_img_1.jpeg",
  "/page_7_img_1.jpeg"
];

/* ── Marquee Text Strip ───────────────────────────────── */
function MarqueeStrip() {
  const items = [
    "FREEHOLD", "15.92 ACRES", "3 RESIDENTIAL TOWERS", "1M SQFT MALL",
    "DAMANSARA HEIGHTS", "MRT CONNECTED", "SEMI-FURNISHED", "PHASE 1 READY",
    "9 CORPORATE TOWERS", "BEVERLY HILLS OF KL",
  ];
  return (
    <div className="absolute bottom-8 sm:bottom-12 left-0 w-full z-10 overflow-hidden pointer-events-none hidden sm:block">
      <div className="marquee-track flex whitespace-nowrap gap-12" style={{ willChange: "transform" }}>
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="text-[9px] uppercase tracking-[0.3em] text-[#34d399]/40 font-sans flex items-center gap-12">
            {item} <span className="w-1 h-1 rounded-sm bg-[#34d399]/20 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── HeroStats removed as per user request ── */

/* ── Magnetic Button Component ────────────────────────── */
function MagneticButton({ children, href, primary = false }: { children: React.ReactNode, href: string, primary?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current!.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.25);
    y.set((clientY - centerY) * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-flex items-center justify-center px-10 py-4 sm:px-14 sm:py-5 group transition-all duration-500 overflow-hidden backdrop-blur-md rounded-full ${primary
        ? "bg-white/10 border border-[#34d399]/50 shadow-[0_0_20px_rgba(52, 211, 153,0.2)] hover:bg-[#34d399] hover:text-black hover:shadow-[0_0_40px_rgba(52, 211, 153,0.5)] hover:-translate-y-1"
        : "bg-black/40 backdrop-blur-md border border-white/20 text-white hover:border-white/60 hover:bg-white/10 hover:-translate-y-1"
        }`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#34d399]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {primary && (
        <span className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-[#34d399]/40 to-transparent transform -skew-x-12 group-hover:animate-[shine-sweep_1.5s_ease-in-out_infinite]" />
      )}
      <span className={`relative z-10 flex items-center gap-3 text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.3em] font-sans font-semibold transition-colors duration-500 ${primary ? "text-[#34d399] group-hover:text-black" : "text-white/70 group-hover:text-white"}`}>
        <span className="relative">
          {children}
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
        </span>
        {primary ? (
          <ArrowDown className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-y-1" />
        ) : (
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </span>
    </motion.a>
  );
}


/* ── Main Hero Component ──────────────────────────────── */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);


  return (
    <section id="hero" ref={containerRef} className="relative w-full h-[100dvh] bg-black flex items-center justify-center overflow-hidden">
      {/* Cinematic Frame Container */}
      <motion.div
        style={{ scale: useTransform(scrollYProgress, [0, 1], [1, 1.1]) }} /* Expanding frame on scroll */
        className="absolute inset-0 w-full h-full overflow-hidden"
      >
        {/* ▸ Layer 0: Hero Background Image Slider */}
        <div className="absolute inset-0 z-0 bg-black">
          {/* Static fallback background to prevent black flashes */}
          <div className="absolute inset-0 z-0">
            <Image src={HERO_IMAGES[0]} alt="Background Fallback" fill priority sizes="100vw" className="object-cover opacity-50" />
          </div>
          <AnimatePresence>
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(10px)", transition: { duration: 2 } }}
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
                onLoad={() => setImageLoaded(true)}
                style={{ filter: "brightness(0.55)" }}
              />
            </motion.div>
          </AnimatePresence>
          {/* Subtle Vignette overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/90 z-20 pointer-events-none" />
        </div>

        {/* ▸ Main Content Overlay */}
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center pt-24 sm:pt-32 pointer-events-none">
          <motion.div
            style={{ y: textY, opacity: heroOpacity }}
            className="w-full max-w-7xl px-4 relative z-50 mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, filter: "blur(20px)", y: 40 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#34d399]/60" />
              <h2 className="text-[#34d399] font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.6em] font-semibold">
                The Beverly Hills of KL
              </h2>
              <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#34d399]/60" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, filter: "blur(30px)", y: 50, scale: 0.9 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0, scale: 1 }}
              transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="flex flex-col items-center justify-center text-[11vw] sm:text-7xl md:text-8xl lg:text-[8.5vw] leading-[0.8] font-sans mb-14 sm:mb-20 tracking-tighter drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
            >
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                className="block font-light text-black uppercase tracking-[0.1em] mb-4 sm:mb-6 text-shadow-luxury text-stroke-emerald text-shadow-emerald-glow"
              >
                Pavilion
              </motion.span>
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.0, ease: "easeOut" }}
                className="text-black uppercase font-bold tracking-tight text-shadow-luxury text-stroke-emerald text-shadow-emerald-glow"
              >
                Damansara
              </motion.span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, filter: "blur(15px)", scale: 0.95 }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              transition={{ delay: 1.4, duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto mt-8 sm:mt-12"
            >
              <MagneticButton href="#units" primary>
                Discover More
              </MagneticButton>

              <MagneticButton href="#contact">
                Register Interest
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Marquee Inside Frame */}
        <MarqueeStrip />

      </motion.div>

      {/* Stats HUD removed as per user request */}

      {/* Scroll indicator (Removed to not clutter the stats) */}

    </section>
  );
}
