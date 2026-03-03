"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Phone, Mail, MapPin, MessageSquare, Send,
  Facebook, Instagram, Globe, ExternalLink,
  ChevronLeft, ChevronRight, CheckCircle, Star,
} from "lucide-react";

/* ── Gallery images ─────────────────────────────────── */
const gallery = [
  { src: "/pdh/ct10_e-broucher__p3_img1.jpeg", label: "Grand Arrival Lobby" },
  { src: "/pdh/ct10_e-broucher__p4_img1.jpeg", label: "Sky Pool — Level 67" },
  { src: "/pdh/imperial_resi_e-broc_fullpage_p5.jpeg", label: "Luxury Residence Interior" },
  { src: "/pdh/pdh_overview_(luxury_p16_img1.jpeg", label: "Rooftop Sky Garden" },
  { src: "/pdh/pdh_r1_&_r2_1br_e-br_p4_img1.jpeg", label: "Premium Suite Living" },
  { src: "/pdh/(feb_2026)_pdh_rc_ro_p1_img3.jpeg", label: "Facade — Damansara Heights" },
  { src: "/pdh/ct10_e-broucher__p6_img1.jpeg", label: "Dining & Entertainment" },
  { src: "/pdh/pdh_overview_(luxury_p6_img1.jpeg", label: "Master Bedroom" },
  { src: "/pdh/pdh_overview_(luxury_p17_img1.jpeg", label: "Aerial Pavilion View" },
  { src: "/pdh/pdh_overview_(luxury_p18_img1.jpeg", label: "Crown Penthouse" },
];

const contactInfo = [
  { icon: Phone, label: "Sales Line", value: "+6011-1522 3700", href: "tel:+601115223700" },
  { icon: MessageSquare, label: "WhatsApp", value: "+6011 2880 8088", href: "https://api.whatsapp.com/send?phone=601115223700" },
  { icon: Mail, label: "Email", value: "sales@paviliondamansaraheights.com", href: "mailto:sales@paviliondamansaraheights.com" },
  { icon: MapPin, label: "Gallery", value: "Jalan Damansara, Damansara Heights, KL", href: null },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/paviliondamansaraheights" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/paviliondamansaraheights" },
  { icon: Globe, label: "Website", href: "https://www.paviliondamansaraheightscondo.com" },
];

const quickLinks = [
  { label: "Unit Layouts", href: "#unit-layouts" },
  { label: "Facilities", href: "#facilities" },
  { label: "Concierge Services", href: "#concierge" },
  { label: "Location", href: "#location" },
];

/* ─────────────────────────────────────────────────── */
export default function Contact() {
  /* Gallery */
  const [galIdx, setGalIdx] = useState(0);
  const galPaused = useRef(false);
  useEffect(() => {
    const t = setInterval(() => { if (!galPaused.current) setGalIdx((i) => (i + 1) % gallery.length); }, 4500);
    return () => clearInterval(t);
  }, []);
  const goGal = (i: number) => { galPaused.current = true; setGalIdx(i); setTimeout(() => { galPaused.current = false; }, 8000); };
  const galPrev = () => goGal((galIdx - 1 + gallery.length) % gallery.length);
  const galNext = () => goGal((galIdx + 1) % gallery.length);

  /* Form */
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => { setForm(f => ({ ...f, [k]: v })); if (errors[k]) setErrors(e => { const n = { ...e }; delete n[k]; return n; }); };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message required";
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputCls = "w-full bg-white border border-[#C49A38]/20 rounded-2xl px-5 py-4 text-[14px] font-sans text-[#333333] placeholder-[#999999] focus:outline-none focus:border-[#C49A38] focus:shadow-[0_0_0_3px_rgba(196,154,56,0.1)] transition-all duration-300";

  return (
    <section id="contact" className="relative overflow-hidden bg-[#FDFBF7]">

      {/* ══════════════════════════════════════
          GALLERY SECTION
      ══════════════════════════════════════ */}
      <div id="gallery" className="relative h-[85vh] overflow-hidden">

        {/* Slides */}
        {gallery.map((g, i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            animate={{ opacity: i === galIdx ? 1 : 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <Image
              src={g.src}
              alt={g.label}
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
          </motion.div>
        ))}

        {/* Warm umber overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1208]/85 via-[#1A1208]/30 to-[#1A1208]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1208]/60 via-transparent to-transparent" />
        {/* Gold accent lines */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49A38] to-transparent opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C49A38]/60 to-transparent" />

        {/* Section label top-left */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20">
          <div className="flex items-center gap-3 px-5 py-2 rounded-full border border-[#C49A38]/40 bg-[#1A1208]/50 backdrop-blur-md">
            <Star className="w-3.5 h-3.5 text-[#C49A38]" />
            <span className="text-[10px] font-sans uppercase tracking-[0.45em] font-bold text-[#C49A38]">Explore The Gallery</span>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={galPrev}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full border-2 border-white/25 bg-[#1A1208]/40 backdrop-blur-md flex items-center justify-center text-white hover:border-[#C49A38] hover:bg-[#C49A38]/20 transition-all duration-300 group"
        >
          <ChevronLeft className="w-6 h-6 group-hover:text-[#C49A38] transition-colors" />
        </button>
        <button
          onClick={galNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full border-2 border-white/25 bg-[#1A1208]/40 backdrop-blur-md flex items-center justify-center text-white hover:border-[#C49A38] hover:bg-[#C49A38]/20 transition-all duration-300 group"
        >
          <ChevronRight className="w-6 h-6 group-hover:text-[#C49A38] transition-colors" />
        </button>

        {/* Bottom HUD — label + thumbnail strip */}
        <div className="absolute bottom-0 left-0 right-0 z-20 px-6 pb-6">
          {/* Active image caption */}
          <AnimatePresence mode="wait">
            <motion.div
              key={galIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="mb-4 flex items-center gap-3"
            >
              <div className="w-6 h-[2px] bg-[#C49A38]" />
              <span className="text-[11px] font-sans uppercase tracking-[0.35em] text-[#C49A38] font-bold">{gallery[galIdx].label}</span>
              <span className="text-[10px] text-white/40">{galIdx + 1} / {gallery.length}</span>
            </motion.div>
          </AnimatePresence>

          {/* Thumbnail strip */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => goGal(i)}
                className={`relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-400 ${i === galIdx
                  ? "w-24 h-16 ring-2 ring-[#C49A38] shadow-[0_0_15px_rgba(196,154,56,0.5)]"
                  : "w-16 h-12 opacity-50 hover:opacity-80 hover:ring-1 hover:ring-[#C49A38]/50"
                  }`}
              >
                <Image src={g.src} alt={g.label} fill sizes="96px" className="object-cover" />
                {i !== galIdx && <div className="absolute inset-0 bg-[#1A1208]/40" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          REGISTER YOUR INTEREST SECTION
      ══════════════════════════════════════ */}
      <div className="relative overflow-hidden">

        {/* Background — warm cream with gold glow */}
        <div className="absolute inset-0 bg-[#FDFBF7]" />
        <div className="absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(ellipse 70% 60% at 70% 50%, rgba(196,154,56,0.8) 0%, transparent 70%)" }}
        />
        {/* Subtle texture grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(rgba(196,154,56,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(196,154,56,.3) 1px, transparent 1px)", backgroundSize: "60px 60px" }}
        />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49A38] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C49A38]/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">

          {/* ── TOP: Heading area (full width) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C49A38]/40 bg-[#C49A38]/10 mb-7">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C49A38] animate-pulse" />
              <span className="text-[10px] font-sans uppercase tracking-[0.4em] font-bold text-[#C49A38]">Priority Access</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-light text-[#333333] leading-tight mb-4">
              Register Your <em className="text-[#C49A38] italic font-light">Interest</em>
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-[#C49A38] to-transparent mb-8" />

            <p className="text-[#555555] font-sans font-light text-[15px] leading-relaxed max-w-xl">
              Be the first to access exclusive floor plans, pricing, and private viewing appointments.
            </p>
          </motion.div>

          {/* ── MIDDLE: Two equal columns side by side ── */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {/* LEFT — Contact info + socials */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#C49A38]/80 to-transparent" />
                <div className="text-[10px] font-sans uppercase tracking-[0.4em] text-[#C49A38] font-bold">Get In Touch</div>
              </div>

              {/* Contact tiles */}
              <div className="flex flex-col gap-4">
                {contactInfo.map((c) => (
                  <div key={c.label} className="group flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl border border-[#C49A38]/30 bg-[#C49A38]/10 flex items-center justify-center shrink-0 group-hover:border-[#C49A38] group-hover:bg-[#C49A38]/20 transition-all duration-300">
                      <c.icon className="w-4 h-4 text-[#C49A38]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[9px] font-sans uppercase tracking-[0.3em] text-[#C49A38] font-bold mb-0.5">{c.label}</div>
                      {c.href ? (
                        <a href={c.href} className="text-[13px] font-sans font-medium text-[#333333] hover:text-[#C49A38] transition-colors">{c.value}</a>
                      ) : (
                        <div className="text-[13px] font-sans font-medium text-[#333333]">{c.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social + WhatsApp */}
              <div className="flex items-center gap-3 mt-10">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#C49A38]/25 flex items-center justify-center hover:border-[#C49A38] hover:bg-[#C49A38]/10 transition-all duration-300 group"
                  >
                    <s.icon className="w-4 h-4 text-[#888888] group-hover:text-[#C49A38] transition-colors" />
                  </a>
                ))}
                <a href="https://api.whatsapp.com/send?phone=601115223700" target="_blank" rel="noopener noreferrer"
                  className="ml-2 flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C49A38] text-white text-[10px] font-sans font-bold uppercase tracking-[0.2em] hover:shadow-[0_0_20px_rgba(196,154,56,0.5)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp Us
                </a>
              </div>
            </motion.div>

            {/* RIGHT — Form card (starts at same level) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative p-10 rounded-3xl bg-white border border-[#C49A38]/20 text-center overflow-hidden shadow-[0_20px_60px_rgba(196,154,56,0.1)]"
                  >
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49A38] to-transparent" />
                    <div className="w-20 h-20 rounded-full border-2 border-[#C49A38]/40 bg-[#C49A38]/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-[#C49A38]" />
                    </div>
                    <h3 className="text-2xl font-heading font-light text-[#333333] mb-3">Interest Registered</h3>
                    <p className="text-[#555555] text-[14px] font-sans font-light leading-relaxed mb-8">
                      Our senior sales consultant will be in touch shortly to arrange your private viewing.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C49A38] hover:text-[#A67C2E] transition-colors"
                    >
                      Submit another enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="relative p-8 sm:p-10 rounded-3xl bg-white border border-[#C49A38]/20 overflow-hidden flex flex-col gap-5 shadow-[0_20px_60px_rgba(196,154,56,0.08)]"
                  >
                    {/* Top gold bar */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49A38] to-transparent" />
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-12 h-[2px] bg-[#C49A38]" />
                    <div className="absolute top-0 left-0 w-[2px] h-12 bg-[#C49A38]" />
                    <div className="absolute bottom-0 right-0 w-12 h-[2px] bg-[#C49A38]/40" />
                    <div className="absolute bottom-0 right-0 w-[2px] h-12 bg-[#C49A38]/40" />

                    {/* Header */}
                    <div className="mb-2">
                      <div className="text-[9px] font-sans uppercase tracking-[0.4em] text-[#C49A38] font-bold mb-3">Complete Your Registration</div>
                      <h3 className="text-2xl sm:text-3xl font-heading font-light text-[#333333] leading-tight">
                        Secure Your <em className="text-[#C49A38] italic">Priority Access</em>
                      </h3>
                    </div>

                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-sans font-bold text-[#555555] uppercase tracking-[0.2em]">
                        Full Name <span className="text-[#C49A38]">*</span>
                      </label>
                      <input
                        value={form.name}
                        onChange={e => set("name", e.target.value)}
                        placeholder="Your name"
                        className={inputCls}
                      />
                      {errors.name && <span className="text-red-400 text-[11px]">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-sans font-bold text-[#555555] uppercase tracking-[0.2em]">
                        Email Address <span className="text-[#C49A38]">*</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => set("email", e.target.value)}
                        placeholder="your@email.com"
                        className={inputCls}
                      />
                      {errors.email && <span className="text-red-400 text-[11px]">{errors.email}</span>}
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-sans font-bold text-[#555555] uppercase tracking-[0.2em]">
                        Message <span className="text-[#C49A38]">*</span>
                      </label>
                      <textarea
                        value={form.message}
                        onChange={e => set("message", e.target.value)}
                        rows={4}
                        placeholder="Tell us your preferred unit type, move-in date, or any questions…"
                        className={inputCls + " resize-none"}
                      />
                      {errors.message && <span className="text-red-400 text-[11px]">{errors.message}</span>}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="relative group w-full py-4 rounded-2xl bg-[#C49A38] text-black font-sans font-bold text-[11px] uppercase tracking-[0.25em] disabled:opacity-60 hover:shadow-[0_0_30px_rgba(196,154,56,0.5)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-700" />
                      <div className="relative flex items-center justify-center gap-2">
                        {submitting ? (
                          <>
                            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="60" strokeDashoffset="15" /></svg>
                            Sending…
                          </>
                        ) : (
                          <><Send className="w-4 h-4" /> Register My Interest</>
                        )}
                      </div>
                    </button>

                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="relative bg-[#F5F0E1] overflow-hidden">
        {/* Subtle gold radial glow */}
        <div className="absolute inset-0 opacity-[0.08]"
          style={{ backgroundImage: "radial-gradient(ellipse 50% 60% at 15% 30%, rgba(196,154,56,0.8) 0%, transparent 70%)" }}
        />
        {/* Gold accent top */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49A38] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-8">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Brand */}
            <div className="lg:w-2/5 flex flex-col pr-0 lg:pr-12">
              <div className="text-3xl sm:text-4xl font-heading font-medium tracking-wide text-[#333333] mb-4">
                PAVILION <span className="text-[#C49A38] italic font-light">Damansara</span>
              </div>
              <div className="w-12 h-[1px] bg-[#C49A38] mb-6" />
              <div className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-[0.4em] text-[#C49A38] mb-5 font-semibold">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C49A38] animate-pulse" />
                Kuala Lumpur
              </div>
              <p className="text-[13px] font-sans font-light text-[#555555] leading-relaxed max-w-sm">
                1,314 luxury freehold residences across 3 premium towers atop the 1 million sq.ft. Pavilion Lifestyle Mall.
              </p>
              <div className="mt-8 flex gap-3">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#C49A38]/30 flex items-center justify-center hover:border-[#C49A38] hover:bg-[#C49A38]/10 transition-all duration-300 group"
                  >
                    <s.icon className="w-4 h-4 text-[#C49A38]/70 group-hover:text-[#C49A38] transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Separator */}
            <div className="hidden lg:block w-[1px] bg-gradient-to-b from-transparent via-[#C49A38]/25 to-transparent" />

            {/* Quick links */}
            <div className="lg:w-1/4 flex flex-col px-0 lg:px-12">
              <h4 className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#C49A38] font-bold mb-7 flex items-center gap-2">
                <Globe className="w-3 h-3" /> Navigation
              </h4>
              <ul className="flex flex-col gap-4">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="group flex items-center gap-3 text-[13px] font-sans font-light text-[#555555] hover:text-[#333333] transition-colors duration-300">
                      <div className="w-1.5 h-1.5 border border-[#C49A38]/50 rotate-45 group-hover:bg-[#C49A38] group-hover:border-[#C49A38] transition-all duration-300" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Separator */}
            <div className="hidden lg:block w-[1px] bg-gradient-to-b from-transparent via-[#C49A38]/25 to-transparent" />

            {/* Contact */}
            <div className="lg:w-1/3 flex flex-col pl-0 lg:pl-12">
              <h4 className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#C49A38] font-bold mb-7 flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Connect With Us
              </h4>
              <div className="flex flex-col gap-5">
                <a href="tel:+601115223700" className="group flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl border border-[#C49A38]/25 bg-[#C49A38]/10 flex items-center justify-center group-hover:border-[#C49A38] group-hover:bg-[#C49A38]/20 transition-all">
                    <Phone className="w-4 h-4 text-[#C49A38]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#C49A38] font-semibold">Sales Line</span>
                    <span className="text-[14px] font-sans font-semibold text-[#333333] tracking-wide">+6011-1522 3700</span>
                  </div>
                </a>
                <a href="https://api.whatsapp.com/send?phone=601115223700" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl border border-[#C49A38]/25 bg-[#C49A38]/10 flex items-center justify-center group-hover:border-[#C49A38] group-hover:bg-[#C49A38]/20 transition-all">
                    <MessageSquare className="w-4 h-4 text-[#C49A38]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#C49A38] font-semibold">WhatsApp</span>
                    <span className="text-[14px] font-sans font-semibold text-[#333333] tracking-wide">+6011 2880 8088</span>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl border border-[#C49A38]/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#C49A38]/60" />
                  </div>
                  <p className="text-[12px] font-sans font-light text-[#555555] leading-relaxed max-w-[200px] mt-1">
                    Jalan Damansara, Damansara Heights,<br />50490 Kuala Lumpur
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C49A38]/30 to-transparent my-10" />

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-2">
            <div className="flex flex-col gap-1 text-center sm:text-left">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#555555]">
                Developer: Impian Ekspresi Sdn Bhd <span className="text-[#C49A38]">(Pavilion Group)</span>
              </span>
              <span className="text-[10px] font-sans font-light text-[#888888]">
                © {new Date().getFullYear()} Pavilion Damansara Heights. All rights reserved.
              </span>
            </div>
            <div className="text-[9px] font-sans font-light text-[#888888] text-center sm:text-right max-w-[260px] leading-relaxed">
              Renders indicative only. All data subject to change. PDPA 2010 compliant.
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
