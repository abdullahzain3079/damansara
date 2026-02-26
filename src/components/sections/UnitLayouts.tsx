"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { BedDouble, Bath, Maximize2, ChevronLeft, ChevronRight, X, ArrowRight, MessageSquare, Building2, Star, Eye } from "lucide-react";

/* ── Unit types ──────────────────────────────────────── */
const residentialUnits = [
  {
    type: "Windsor", label: "Luxury Suites",
    sqft: "614 - 1,831", sqm: "57 - 170", beds: 0, baths: 1,
    floors: "Tower 1",
    image: "/page_15_img_1.jpeg",
    bgImage: "/page_15_img_1.jpeg",
    price: "Enquire Now",
    features: ["Semi-Furnished", "1-2 Car Parks", "City Views", "R2 Maintenance RM0.92psf"],
    highlight: true,
  },
  {
    type: "Regent", label: "Premium Residences",
    sqft: "605 - 1,878", sqm: "56 - 174", beds: 2, baths: 0,
    floors: "Tower 2",
    image: "/page_15_img_5.jpeg",
    bgImage: "/page_15_img_5.jpeg",
    price: "Enquire Now",
    features: ["Semi-Furnished", "1-2 Car Parks", "Premium Layouts", "R1 Maintenance RM0.92psf"],
    highlight: false,
  },
  {
    type: "Crown", label: "Sky Residences",
    sqft: "2,303 - 2,803", sqm: "214 - 260", beds: 3, baths: 0,
    floors: "Tower 3",
    image: "/page_15_img_4.jpeg",
    bgImage: "/page_15_img_4.jpeg",
    price: "Enquire Now",
    features: ["Semi-Furnished", "2-3 Car Parks", "Panoramic Views", "R3 Maintenance RM0.87psf"],
    highlight: true,
  },
];

const corporateUnits = [
  {
    type: "Phase 1", label: "Corporate Towers",
    sqft: "Various Sizes", sqm: "Various", beds: 0, baths: 0,
    floors: "9 Towers",
    image: "/page_16_img_1.jpeg",
    bgImage: "/page_16_img_1.jpeg",
    price: "Upon Request",
    features: ["Completed & Moving In", "MSC Status Ready", "Premium Lobby", "Direct Mall Access"],
    highlight: true,
  },
];

type Unit = typeof residentialUnits[0];

/* ── BG image slider per unit ─────────────────────────── */
function UnitBg({ unit }: { unit: Unit }) {
  return (
    <div className="absolute inset-0">
      <motion.div
        key={unit.type}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        <Image src={unit.bgImage} alt={unit.label} fill sizes="100vw" priority className="object-cover" />
      </motion.div>
      {/* Deep navy overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/98 via-black/85 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60" />
    </div>
  );
}

/* ── Unit Detail Modal ────────────────────────────────── */
function UnitModal({ unit, onClose }: { unit: Unit; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" />
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 max-w-3xl w-full overflow-hidden rounded-sm border border-[#34d399]/30 bg-[#050505] max-h-[90vh] overflow-y-auto shadow-[0_10px_40px_rgba(52, 211, 153,0.15)]"
      >
        {/* Image */}
        <div className="relative h-40 sm:h-60 overflow-hidden">
          <Image src={unit.image} alt={unit.label} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-white/50 hover:text-[#34d399] transition-colors z-20">
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6">
            <div className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.3em] font-semibold text-[#34d399] mb-2">{unit.type} — {unit.label}</div>
            <div className="text-3xl sm:text-4xl font-heading font-medium text-white tracking-tight">{unit.sqft} <span className="text-xl font-normal text-white/60">sq.ft.</span></div>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-5 sm:mb-6">
            {[
              { label: "Size", value: `${unit.sqft} sq.ft.`, icon: Maximize2 },
              { label: "Floor", value: unit.floors, icon: Building2 },
              { label: "Price", value: unit.price, icon: Star },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center p-4 rounded-sm bg-black/50 border border-white/10 text-center gap-1.5">
                <s.icon className="w-4 h-4 text-[#34d399]" />
                <div className="text-sm font-sans font-medium text-white">{s.value}</div>
                <div className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#34d399]/70 font-semibold">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-6">
            {unit.features.map((f) => (
              <span key={f} className="feature-tag">{f}</span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <a
              href={`https://wa.me/60112880808?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(unit.type)}%20at%20Pavilion%20Damansara%20Heights`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald flex-1 rounded-xl py-3 sm:py-3.5"
            >
              <MessageSquare className="w-4 h-4" />
              Enquire on WhatsApp
            </a>
            <a href="#contact" onClick={onClose} className="btn-ghost-emerald flex-1 rounded-xl py-3 sm:py-3.5">
              Register Interest
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function UnitLayouts() {
  const [tab, setTab] = useState<"residential" | "corporate">("residential");
  const units = tab === "residential" ? residentialUnits : corporateUnits;
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalUnit, setModalUnit] = useState<Unit | null>(null);
  const [paused, setPaused] = useState(false);
  const activeUnit = units[activeIdx] as Unit;

  /* Reset when tab changes */
  useEffect(() => { setActiveIdx(0); }, [tab]);

  /* Auto-advance */
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActiveIdx((i) => (i + 1) % units.length), 5500);
    return () => clearInterval(t);
  }, [paused, units.length]);

  const select = (i: number) => { setActiveIdx(i); setPaused(true); setTimeout(() => setPaused(false), 10000); };

  return (
    <section id="units" className="relative min-h-screen overflow-hidden bg-black">

      {/* Dynamic bg per unit */}
      <AnimatePresence>
        <UnitBg key={`${tab}-${activeIdx}`} unit={activeUnit} />
      </AnimatePresence>

      <div className="relative z-10 min-h-screen flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 py-20 sm:py-28">

        {/* Header */}
        <div className="mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            className="text-[#34d399] font-sans text-[10px] uppercase tracking-[0.4em] font-semibold flex items-center gap-3 mb-5"
          >
            <Building2 className="w-3.5 h-3.5" />
            Residences & Corporate Suites
          </motion.div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl md:text-6xl font-heading font-normal text-white leading-tight drop-shadow-lg"
            >
              Unit <em className="italic font-light text-white/90">Layouts</em>
            </motion.h2>

            {/* Tab switcher */}
            <div className="flex gap-6 border-b border-white/10 pb-2 overflow-x-auto scrollbar-hide flex-nowrap shrink-0">
              {(["residential", "corporate"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative pb-3 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] font-semibold transition-colors whitespace-nowrap ${tab === t ? "text-[#34d399]" : "text-white/40 hover:text-white/70"}`}
                >
                  {t === "residential" ? "Luxury Residences" : "Corporate Suites"}
                  {tab === t && (
                    <motion.div layoutId="unit-tab-underline" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#34d399]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div className="flex-1 grid lg:grid-cols-12 gap-8 lg:gap-12 mt-6">

          {/* Unit list — sleek futuristic sidebar */}
          <div className="lg:col-span-4 flex lg:flex-col gap-4 overflow-x-auto lg:overflow-y-auto lg:max-h-[70vh] pr-0 lg:pr-2 pb-4 lg:pb-0 scrollbar-hide relative">
            <div className="hidden lg:block absolute left-[15px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#34d399]/20 to-transparent" />

            <AnimatePresence mode="popLayout">
              {units.map((u, i) => (
                <motion.button
                  key={u.type}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => select(i)}
                  className={`group relative text-left py-4 sm:py-5 pl-10 pr-6 rounded-xl border border-transparent transition-all duration-700 min-w-[220px] sm:min-w-[260px] lg:min-w-0 flex-shrink-0 lg:flex-shrink overflow-hidden ${i === activeIdx
                    ? "bg-gradient-to-r from-[#34d399]/10 to-transparent border-white/10"
                    : "hover:bg-white/[0.02]"}`}
                >
                  {/* Futuristic Active Indicator */}
                  <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-[30px] h-[1px] transition-all duration-500 ${i === activeIdx ? "bg-[#34d399] shadow-[0_0_10px_rgba(52,211,153,0.8)]" : "bg-white/20 group-hover:bg-[#34d399]/50 group-hover:w-[40px]"}`} />

                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`text-[9px] font-sans uppercase tracking-[0.3em] font-bold ${i === activeIdx ? "text-[#34d399] drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" : "text-white/40 group-hover:text-white/60"}`}>
                        0{i + 1} // {(u as Unit).type}
                      </span>
                      {(u as Unit).highlight && (
                        <span className="text-[7px] uppercase tracking-widest px-1.5 py-0.5 rounded-sm border border-[#34d399]/50 text-[#34d399] bg-[#34d399]/10 shadow-[0_0_8px_rgba(52,211,153,0.3)]">Hot</span>
                      )}
                    </div>
                  </div>

                  <div className={`text-xl sm:text-2xl font-heading font-light tracking-wide transition-colors duration-500 ${i === activeIdx ? "text-white drop-shadow-md" : "text-white/50 group-hover:text-white/80"}`}>
                    {(u as Unit).label}
                  </div>

                  {/* Subtle sweep animation on active */}
                  {i === activeIdx && (
                    <motion.div
                      layoutId="unit-active-glow"
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#34d399]/5 to-transparent skew-x-12 animate-[shine-sweep_2s_ease-in-out_infinite]"
                    />
                  )}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {/* Unit showcase — HUD Style */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`showcase-${tab}-${activeIdx}`}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 flex flex-col gap-6"
            >
              {/* Image card with neon brackets */}
              <div className="relative aspect-[4/3] sm:aspect-[16/9] rounded-2xl overflow-hidden group img-card-hover bg-[#050505]">
                {/* Neon Corner Brackets */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#34d399]/70 rounded-tl-2xl z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_0_15px_rgba(52,211,153,0.3)]" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#34d399]/70 rounded-br-2xl z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_0_15px_rgba(52,211,153,0.3)]" />

                <Image src={activeUnit.image} alt={activeUnit.label} fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover opacity-80 transition-transform duration-[2s] ease-out group-hover:scale-105 group-hover:opacity-100 mix-blend-luminosity hover:mix-blend-normal" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Top Info HUD */}
                <div className="absolute top-5 left-5 flex items-center gap-3 z-20">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md">
                    <div className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    <span className="text-[9px] uppercase tracking-[0.2em] font-sans font-bold text-white">{activeUnit.type} Area</span>
                  </div>
                </div>

                {/* Bottom Info HUD */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-20">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <div className="text-[10px] uppercase font-sans tracking-[0.3em] font-semibold text-[#34d399] mb-2">{activeUnit.floors}</div>
                      <div className="text-4xl sm:text-5xl font-heading font-light text-white tracking-tight leading-none drop-shadow-xl">{activeUnit.label}</div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="text-3xl sm:text-4xl font-heading font-medium text-white drop-shadow-lg">{activeUnit.sqft} <span className="text-sm font-sans font-light tracking-wide text-white/50">sq.ft.</span></div>
                    </div>
                  </div>
                </div>

                {/* View button overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 bg-black/20 backdrop-blur-[2px]">
                  <button
                    onClick={() => setModalUnit(activeUnit)}
                    className="flex items-center gap-3 px-6 py-3 rounded-full bg-black/80 border border-[#34d399]/50 hover:border-[#34d399] text-white hover:text-[#34d399] transition-all duration-300 shadow-[0_0_30px_rgba(52,211,153,0.3)] hover:shadow-[0_0_50px_rgba(52,211,153,0.5)] transform hover:scale-105"
                  >
                    <Eye className="w-4 h-4" /> <span className="text-[10px] uppercase font-sans tracking-[0.2em] font-bold">Inspect Layout</span>
                  </button>
                </div>
              </div>

              {/* Minimalist Data Grid beneath Image */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#0a0a0a] border border-white/5 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#34d399]/30 to-transparent" />
                {[
                  { icon: Maximize2, label: "Size", val: `${activeUnit.sqft} sf` },
                  { icon: BedDouble, label: "Beds", val: Number(activeUnit.beds) > 0 ? String(activeUnit.beds) : "—" },
                  { icon: Bath, label: "Baths", val: Number(activeUnit.baths) > 0 ? String(activeUnit.baths) : "—" },
                  { icon: Building2, label: "Zone", val: activeUnit.floors },
                ].map((s, idx) => (
                  <div key={s.label} className={`relative flex flex-col p-2 pl-4 border-l border-white/10 hover:border-[#34d399]/50 transition-colors duration-500 group`}>
                    <div className="flex items-center gap-2 mb-2">
                      <s.icon className="w-3.5 h-3.5 text-white/30 group-hover:text-[#34d399] transition-colors" strokeWidth={1.5} />
                      <div className="text-[9px] uppercase font-sans tracking-[0.2em] text-white/40 group-hover:text-[#34d399]/80 transition-colors">{s.label}</div>
                    </div>
                    <div className="text-xl font-heading font-normal text-white">{s.val}</div>
                  </div>
                ))}
              </div>

              {/* Action Bar (Features + CTAs) */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mt-2">
                <div className="flex flex-wrap gap-2">
                  {activeUnit.features.map((f) => (
                    <span key={f} className="text-[10px] font-sans font-medium uppercase tracking-widest text-white/50 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:border-[#34d399]/30 hover:text-white transition-colors">{f}</span>
                  ))}
                </div>

                <div className="flex gap-3 w-full sm:w-auto shrink-0">
                  <a
                    href={`https://wa.me/60112880808?text=I'm%20interested%20in%20${encodeURIComponent(activeUnit.type)}%20at%20Pavilion%20Damansara%20Heights`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 text-[10px] uppercase font-sans tracking-[0.2em] font-bold text-[#34d399] bg-[#34d399]/5 border border-[#34d399]/50 hover:bg-[#34d399] hover:text-black rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(52,211,153,0.1)] hover:shadow-[0_0_25px_rgba(52,211,153,0.4)]"
                  >
                    <MessageSquare className="w-4 h-4" /> Message
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-1.5 mt-8">
          {units.map((_, i) => (
            <button key={i} onClick={() => select(i)} className={`slider-dot ${i === activeIdx ? "active" : "w-1.5 h-1.5"}`} />
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#34d399]/30 to-transparent" />

      {/* Modal */}
      <AnimatePresence>
        {modalUnit && <UnitModal unit={modalUnit} onClose={() => setModalUnit(null)} />}
      </AnimatePresence>
    </section>
  );
}
