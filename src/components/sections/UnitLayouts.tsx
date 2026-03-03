"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { BedDouble, Bath, Maximize2, Building2, MessageSquare, Eye, X, Star } from "lucide-react";

const residentialUnits = [
  {
    type: "Windsor",
    label: "Luxury Suites",
    sqft: "614 – 1,831",
    beds: 0,
    baths: 1,
    floors: "Tower 1",
    image: "/pdh/pdh_r1_&_r2_1br_e-br_p4_img1.jpeg",
    bgImage: "/pdh/imperial_resi_e-broc_fullpage_p5.jpeg",
    price: "Enquire Now",
    features: ["Semi-Furnished", "1–2 Car Parks", "City Views", "RM0.92psf Maintenance"],
    highlight: true,
  },
  {
    type: "Regent",
    label: "Premium Residences",
    sqft: "605 – 1,878",
    beds: 2,
    baths: 0,
    floors: "Tower 2",
    image: "/pdh/pdh_overview_(luxury_p6_img1.jpeg",
    bgImage: "/pdh/imperial_resi_e-broc_fullpage_p5.jpeg",
    price: "Enquire Now",
    features: ["Semi-Furnished", "1–2 Car Parks", "Premium Layouts", "RM0.92psf Maintenance"],
    highlight: false,
  },
  {
    type: "Crown",
    label: "Sky Residences",
    sqft: "2,303 – 2,803",
    beds: 3,
    baths: 0,
    floors: "Tower 3",
    image: "/pdh/pdh_overview_(luxury_p7_img1.jpeg",
    bgImage: "/pdh/imperial_resi_e-broc_fullpage_p5.jpeg",
    price: "Enquire Now",
    features: ["Semi-Furnished", "2–3 Car Parks", "Panoramic Views", "RM0.87psf Maintenance"],
    highlight: true,
  },
];

type Unit = typeof residentialUnits[0];

function UnitModal({ unit, onClose }: { unit: Unit; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-lg" />
      <motion.div
        initial={{ scale: 0.96, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 20 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 max-w-2xl w-full rounded-3xl bg-white border border-[#C49A38]/20 overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)] max-h-[90vh] overflow-y-auto"
      >
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#C49A38] to-transparent" />
        <div className="relative h-52 overflow-hidden">
          <Image src={unit.image} alt={unit.label} fill sizes="700px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 border border-[#C49A38]/20 text-[#888] hover:text-[#C49A38] transition-colors z-20">
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-6">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#C49A38] font-bold font-sans">{unit.type} · {unit.label}</div>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="text-3xl font-heading font-normal text-black mb-1">{unit.sqft} <span className="text-base font-sans font-light text-[#888]">sq.ft.</span></div>
          <div className="text-xs text-[#C49A38] font-sans uppercase tracking-widest font-bold mb-6">{unit.floors}</div>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Size", value: `${unit.sqft} sf`, icon: Maximize2 },
              { label: "Zone", value: unit.floors, icon: Building2 },
              { label: "Price", value: unit.price, icon: Star },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center p-4 rounded-2xl bg-[#FDFBF7] border border-[#C49A38]/20 text-center gap-1.5">
                <s.icon className="w-4 h-4 text-[#C49A38]" />
                <div className="text-sm font-sans font-semibold text-black">{s.value}</div>
                <div className="text-[9px] font-sans uppercase tracking-widest text-[#C49A38]/70 font-bold">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {unit.features.map((f) => (
              <span key={f} className="px-4 py-1.5 rounded-full bg-[#FDFBF7] border border-[#C49A38]/30 text-[10px] text-[#C49A38] font-sans font-bold uppercase tracking-[0.1em]">{f}</span>
            ))}
          </div>
          <a
            href={`https://wa.me/60112880808?text=Hi%2C%20I'm%20interested%20in%20the%20${encodeURIComponent(unit.type)}%20at%20Pavilion%20Damansara%20Heights`}
            target="_blank" rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl bg-[#C49A38] text-black font-sans font-bold text-[11px] uppercase tracking-[0.2em] hover:shadow-[0_0_30px_rgba(196,154,56,0.4)] transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4" /> Enquire on WhatsApp
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function UnitLayouts() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalUnit, setModalUnit] = useState<Unit | null>(null);
  const [paused, setPaused] = useState(false);
  const activeUnit = residentialUnits[activeIdx];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActiveIdx((i) => (i + 1) % residentialUnits.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const select = (i: number) => {
    setActiveIdx(i);
    setPaused(true);
    setTimeout(() => setPaused(false), 10000);
  };

  return (
    <section id="units" className="relative overflow-hidden min-h-screen">

      {/* Full-bleed background — highly visible */}
      <AnimatePresence>
        <motion.div
          key={`bg-${activeIdx}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image src={activeUnit.bgImage} alt="" fill sizes="100vw" priority className="object-cover" />
        </motion.div>
      </AnimatePresence>

      {/* Overlays — minimal, let image breathe */}
      {/* Dark rich umber tone — aligns with bronze palette, NOT black */}
      <div className="absolute inset-0 bg-[#1C1410]/70" />
      {/* Left-side slight lightening for content panel contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/40 via-transparent to-transparent" />
      {/* Subtle vignette edges */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/80 via-transparent to-[#1C1410]/50" />
      {/* Gold shimmer accent lines */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49A38] to-transparent opacity-80" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C49A38]/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-16 sm:py-24 min-h-screen flex flex-col justify-center">

        {/* Header */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#C49A38] font-sans text-[10px] uppercase tracking-[0.45em] font-bold flex items-center gap-3 mb-4"
          >
            <Building2 className="w-3.5 h-3.5" />
            Luxury Residences · Pavilion Damansara Heights
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl font-heading font-normal text-white leading-tight drop-shadow-lg"
          >
            Unit <em className="italic font-light text-[#C49A38]">Layouts</em>
          </motion.h2>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">

          {/* LEFT: Unit selector */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {residentialUnits.map((u, i) => (
              <motion.button
                key={u.type}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                onClick={() => select(i)}
                className={`group relative text-left rounded-2xl border transition-all duration-500 overflow-hidden
                  ${i === activeIdx
                    ? "bg-[#C49A38] border-[#C49A38] shadow-[0_10px_40px_rgba(196,154,56,0.4)]"
                    : "bg-white/10 border-white/15 hover:border-[#C49A38]/50 hover:bg-white/15 backdrop-blur-md"
                  }`}
              >
                {i === activeIdx && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent" />
                )}
                <div className="relative px-6 py-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[9px] font-sans uppercase tracking-[0.35em] font-bold
                      ${i === activeIdx ? "text-black/60" : "text-[#C49A38]"}`}>
                      0{i + 1} · {u.type}
                    </span>
                    {u.highlight && (
                      <span className={`text-[7px] uppercase tracking-widest px-2 py-0.5 rounded-full border font-bold
                        ${i === activeIdx ? "border-black/20 text-black/50 bg-black/10" : "border-[#C49A38]/50 text-[#C49A38] bg-[#C49A38]/10"}`}>
                        Hot
                      </span>
                    )}
                  </div>
                  <div className={`text-xl sm:text-2xl font-heading font-light tracking-wide transition-colors duration-500
                    ${i === activeIdx ? "text-black" : "text-white group-hover:text-white"}`}>
                    {u.label}
                  </div>
                  <div className={`text-[11px] font-sans mt-1.5 font-medium
                    ${i === activeIdx ? "text-black/55" : "text-white/50 group-hover:text-white/70"}`}>
                    {u.sqft} <span className="text-[9px]">sq.ft.</span>
                  </div>
                </div>
              </motion.button>
            ))}

            {/* Pagination */}
            <div className="flex gap-2 mt-2 pl-1">
              {residentialUnits.map((_, i) => (
                <button
                  key={i}
                  onClick={() => select(i)}
                  className={`rounded-full transition-all duration-500
                    ${i === activeIdx
                      ? "bg-[#C49A38] w-8 h-2 shadow-[0_0_12px_rgba(196,154,56,0.6)]"
                      : "bg-white/30 hover:bg-[#C49A38]/60 w-2 h-2"}`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`showcase-${activeIdx}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 flex flex-col gap-5"
            >
              {/* Floor plan image */}
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden group shadow-[0_10px_60px_rgba(0,0,0,0.4)] border border-white/10">
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-14 h-14 border-t-2 border-l-2 border-[#C49A38]/70 rounded-tl-3xl z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 right-0 w-14 h-14 border-b-2 border-r-2 border-[#C49A38]/70 rounded-br-3xl z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <Image
                  src={activeUnit.image}
                  alt={activeUnit.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/85 via-[#1C1410]/20 to-transparent" />

                {/* Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#C49A38]/40 backdrop-blur-md">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C49A38] animate-pulse shadow-[0_0_8px_rgba(196,154,56,0.9)]" />
                    <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-white">{activeUnit.type} Area</span>
                  </div>
                </div>

                {/* Bottom HUD */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-20">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-[#C49A38] font-bold font-sans mb-2">{activeUnit.floors}</div>
                      <div className="text-3xl sm:text-4xl font-heading font-light text-white leading-none drop-shadow-lg">{activeUnit.label}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl sm:text-3xl font-heading font-medium text-white drop-shadow-md">{activeUnit.sqft}</div>
                      <div className="text-[9px] font-sans text-white/50 uppercase tracking-widest mt-1">sq.ft.</div>
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 bg-black/25 backdrop-blur-[2px]">
                  <button
                    onClick={() => setModalUnit(activeUnit)}
                    className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-[#C49A38]/30 hover:border-[#C49A38] text-black font-sans font-bold text-[10px] uppercase tracking-[0.25em] transition-all duration-300 shadow-2xl hover:shadow-[0_0_40px_rgba(196,154,56,0.5)] hover:scale-105"
                  >
                    <Eye className="w-4 h-4 text-[#C49A38]" /> Inspect Layout
                  </button>
                </div>
              </div>

              {/* Stats bar — glassmorphism */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md shadow-lg">
                {[
                  { icon: Maximize2, label: "Size", val: `${activeUnit.sqft} sf` },
                  { icon: BedDouble, label: "Beds", val: Number(activeUnit.beds) > 0 ? String(activeUnit.beds) : "—" },
                  { icon: Bath, label: "Baths", val: Number(activeUnit.baths) > 0 ? String(activeUnit.baths) : "—" },
                  { icon: Building2, label: "Zone", val: activeUnit.floors },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col gap-1.5 pl-4 border-l border-[#C49A38]/30 hover:border-[#C49A38]/70 transition-colors group cursor-default">
                    <div className="flex items-center gap-1.5">
                      <s.icon className="w-3 h-3 text-[#C49A38]" strokeWidth={1.5} />
                      <span className="text-[9px] uppercase tracking-widest font-sans font-bold text-white/50 group-hover:text-[#C49A38]/80 transition-colors">{s.label}</span>
                    </div>
                    <div className="text-lg font-heading font-normal text-white">{s.val}</div>
                  </div>
                ))}
              </div>

              {/* Features + CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap gap-2">
                  {activeUnit.features.map((f) => (
                    <span key={f}
                      className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#C49A38] px-3.5 py-1.5 rounded-full border border-[#C49A38]/30 bg-[#C49A38]/10 backdrop-blur-sm hover:border-[#C49A38]/60 hover:bg-[#C49A38]/20 transition-all duration-300">
                      {f}
                    </span>
                  ))}
                </div>
                <a
                  href={`https://wa.me/60112880808?text=I'm%20interested%20in%20${encodeURIComponent(activeUnit.type)}%20at%20Pavilion%20Damansara%20Heights`}
                  target="_blank" rel="noopener noreferrer"
                  className="shrink-0 relative flex items-center gap-2 px-7 py-3 rounded-full bg-[#C49A38] text-black font-sans font-bold text-[10px] uppercase tracking-[0.2em] hover:shadow-[0_0_30px_rgba(196,154,56,0.6)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-12" />
                  <MessageSquare className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">Enquire Now</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {modalUnit && <UnitModal unit={modalUnit} onClose={() => setModalUnit(null)} />}
      </AnimatePresence>
    </section>
  );
}
