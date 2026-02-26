"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Phone, Mail, MapPin, Clock, Facebook, Instagram, Globe,
  ExternalLink, CheckCircle, ChevronLeft, ChevronRight,
  MessageSquare, Send, AlertCircle,
} from "lucide-react";

/* ── Gallery images ──────────────────────────────────── */
const gallery = [
  "/pdh/pdh_overview_(luxury_fullpage_p2.jpeg",
  "/pdh/pdh_overview_(luxury_fullpage_p5.jpeg",
  "/pdh/pdh_r1_&_r2_1br_e-br_fullpage_p5.jpeg",
  "/pdh/pdh_overview_(luxury_fullpage_p10.jpeg",
  "/pdh/pdh_r1_&_r2_1br_e-br_fullpage_p4.jpeg",
  "/pdh/pdh_overview_(luxury_fullpage_p3.jpeg",
  "/pdh/pdh_r1_&_r2_1br_e-br_fullpage_p7.jpeg",
  "/pdh/pdh_r1_&_r2_1br_e-br_fullpage_p8.jpeg",
  "/pdh/pdh_overview_(luxury_fullpage_p11.jpeg",
  "/pdh/pdh_r1_&_r2_1br_e-br_fullpage_p10.jpeg",
];

/* ── Form options ────────────────────────────────────── */
const unitTypes = [
  "Windsor — Studio (504 sqft)",
  "Windsor — 1BR + Study (770 sqft)",
  "Windsor — 2BR (966 sqft)",
  "Windsor — 2BR + Study (1,100 sqft)",
  "Regent — 1BR + Study (772 sqft)",
  "Regent — 2BR + Study (1,272 sqft)",
  "Regent — 3BR (1,255 sqft)",
  "Crown — 2,303 sqft",
  "Crown — 2,803 sqft",
];

const budgetRanges = [
  "RM 1.2M – RM 1.5M",
  "RM 1.5M – RM 2M",
  "RM 2M – RM 3M",
  "RM 3M – RM 5M",
  "Above RM 5M",
];

const hearAboutUs = [
  "iProperty.com.my",
  "PropertyGuru",
  "Mudah.my",
  "Facebook / Instagram",
  "Friend / Referral",
  "Sales Gallery Visit",
  "Newspaper / Magazine",
  "Other",
];

const nationalities = [
  "Malaysian",
  "Singaporean",
  "Chinese",
  "Taiwanese",
  "Hong Kong",
  "Indonesian",
  "Japanese",
  "Korean",
  "British",
  "Australian",
  "Other",
];

/* ── Contact details ─────────────────────────────────── */
const contactInfo = [
  { icon: Phone, label: "Sales Line", value: "+6011-1522 3700", href: "tel:+601115223700" },
  { icon: Phone, label: "Mobile / WhatsApp", value: "+6011 2880 8088", href: "https://api.whatsapp.com/send?phone=601115223700" },
  { icon: Mail, label: "Email Enquiry", value: "sales@paviliondamansaraheights.com", href: "mailto:sales@paviliondamansaraheights.com" },
  { icon: MapPin, label: "Sales Gallery", value: "Level 3, Menara Khuan Choo, 75A Jalan Damansara, Damansara Heights, 50490 Kuala Lumpur", href: "https://maps.google.com/?q=Pavilion+Square+KL" },
  { icon: Clock, label: "Opening Hours", value: "Monday – Sunday: 10:00 AM – 7:00 PM", href: null },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/paviliondamansaraheights" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/paviliondamansaraheights" },
  { icon: Globe, label: "Website", href: "https://www.paviliondamansaraheightscondo.com" },
];

const quickLinks = [
  { label: "About Pavilion Damansara Heights", href: "#" },
  { label: "Unit Layouts", href: "#unit-layouts" },
  { label: "Facilities", href: "#facilities" },
  { label: "Concierge Services", href: "#concierge" },
  { label: "Location", href: "#location" },
];

/* ── Form field helper ───────────────────────────────── */
function InputField({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 relative group">
      <label className="text-[11px] font-sans font-bold text-white/60 uppercase tracking-[0.15em] transition-colors group-focus-within:text-[#34d399]">
        {label} {required && <span className="text-[#34d399] ml-1">*</span>}
      </label>
      {children}
      {error && (
        <div className="flex items-center gap-1.5 text-red-400 text-[11px] mt-1 bg-red-400/10 px-3 py-1.5 rounded-md border border-red-400/20 w-fit">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </div>
      )}
    </div>
  );
}

const inputCls =
  "w-full bg-[#0a0f0d] border border-white/10 rounded-xl px-5 py-4 text-[14px] font-sans text-white placeholder-white/20 hover:border-white/30 focus:outline-none focus:border-[#34d399]/60 focus:bg-[#34d399]/5 appearance-none focus:shadow-[0_0_20px_rgba(52,211,153,0.15)] transition-all duration-300";

const selectCls = inputCls + " cursor-pointer bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%208l5%205%205-5%22%20stroke%3D%22%23ffffff%22%20fill%3D%22none%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px_16px] bg-[position:right_1rem_center] bg-no-repeat pr-12";

/* ── Component ───────────────────────────────────────── */
export default function Contact() {
  /* Gallery state */
  const [galIdx, setGalIdx] = useState(0);
  const galPaused = useRef(false);
  useEffect(() => {
    const t = setInterval(() => { if (!galPaused.current) setGalIdx((i) => (i + 1) % gallery.length); }, 3800);
    return () => clearInterval(t);
  }, []);
  const galPrev = () => { galPaused.current = true; setGalIdx((i) => (i - 1 + gallery.length) % gallery.length); setTimeout(() => { galPaused.current = false; }, 7000); };
  const galNext = () => { galPaused.current = true; setGalIdx((i) => (i + 1) % gallery.length); setTimeout(() => { galPaused.current = false; }, 7000); };

  /* Form state */
  const [form, setForm] = useState({ salutation: "Mr", name: "", nric: "", nationality: "Malaysian", email: "", phone: "", propertyType: "Residential", unitType: "", budget: "", hearAbout: "", message: "", pdpa: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k: string, v: string | boolean) => { setForm((f) => ({ ...f, [k]: v })); if (errors[k]) setErrors((e) => { const n = { ...e }; delete n[k]; return n; }); };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.phone.match(/^(\+?6?0)[0-9]{8,10}$/)) e.phone = "Valid Malaysian phone required";
    if (!form.unitType) e.unitType = "Please select a unit type";
    if (!form.pdpa) e.pdpa = "PDPA consent is required";
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500)); // ~API call
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-black">

      {/* ── GALLERY HERO ──────────────────────────────── */}
      <div className="relative h-[60vh] sm:h-[70vh] overflow-hidden">
        {gallery.map((src, i) => (
          <motion.div key={i} className="absolute inset-0" animate={{ opacity: i === galIdx ? 1 : 0 }} transition={{ duration: 1.4 }}>
            <Image src={src} alt="Pavilion Damansara Heights" fill sizes="100vw" priority={i === 0} className="object-cover kb-zoom-bg" style={{ filter: "brightness(0.45)" }} />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/10" />

        {/* Gallery controls */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-5 z-10">
          <button onClick={galPrev} className="slider-arrow"><ChevronLeft className="w-4 h-4" /></button>
          <button onClick={galNext} className="slider-arrow"><ChevronRight className="w-4 h-4" /></button>
        </div>
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 overflow-x-auto max-w-[90vw] scrollbar-hide px-2 gap-1.5">
          {gallery.map((_, i) => <button key={i} onClick={() => { galPaused.current = true; setGalIdx(i); setTimeout(() => { galPaused.current = false; }, 7000); }} className={`slider-dot ${i === galIdx ? "active" : ""}`} />)}
        </div>

        {/* Headline */}
        <div className="absolute bottom-12 left-0 right-0 px-6 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -15, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} className="text-[#34d399] font-sans text-[10px] uppercase tracking-[0.4em] font-semibold flex items-center gap-3 mb-5">
            <Mail className="w-3.5 h-3.5" />Get In Touch
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="text-3xl sm:text-5xl md:text-6xl font-heading font-normal text-white leading-tight mb-4 drop-shadow-lg">
            Register Your <em className="italic font-light text-white/90">Interest</em>
          </motion.h2>
        </div>
      </div>

      {/* ── CONTENT ───────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-28">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-16 items-start">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div>
              <div className="section-divider mb-5" />
              <p className="text-white/60 font-sans font-light text-[15px] leading-relaxed mb-6 sm:mb-8 max-w-md">
                Speak with our dedicated sales consultants to schedule a private viewing at our gallery in the heart of KL City Centre.
              </p>
            </div>

            {/* Contact items */}
            <div className="flex flex-col gap-3">
              {contactInfo.map((c) => (
                <div key={c.label} className="group bg-[#050505]/60 border border-white/5 hover:border-[#34d399]/30 transition-all duration-500 rounded-sm p-4 sm:p-5 flex items-start gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-sm bg-[#34d399]/5 border border-[#34d399]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#34d399]/10 transition-colors">
                    <c.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#34d399]" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#34d399]/80 group-hover:text-[#34d399] transition-colors mb-1">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-[13px] sm:text-[14px] font-sans font-medium text-white/80 hover:text-white transition-colors duration-200">
                        {c.value}
                      </a>
                    ) : (
                      <div className="text-[13px] sm:text-[14px] font-sans font-medium text-white/80">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="mt-2">
              <div className="text-[10px] font-sans uppercase tracking-[0.3em] text-white/40 mb-3 font-semibold">Follow Us</div>
              <div className="flex gap-2 sm:gap-3">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="group w-10 h-10 rounded-sm bg-[#050505]/80 border border-white/10 flex items-center justify-center hover:border-[#34d399]/50 hover:bg-[#34d399]/10 transition-all duration-300"
                  >
                    <s.icon className="w-4 h-4 text-white/50 group-hover:text-[#34d399] transition-colors duration-300" />
                  </a>
                ))}
                <a href="https://www.paviliondamansaraheightscondo.com" target="_blank" rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 h-10 rounded-sm bg-[#050505]/80 border border-white/10 text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-white/50 hover:text-[#34d399] hover:border-[#34d399]/50 hover:bg-[#34d399]/10 transition-all duration-300">
                  <ExternalLink className="w-3.5 h-3.5" />Official Site
                </a>
              </div>
            </div>

            {/* WhatsApp button */}
            <a href="https://api.whatsapp.com/send?phone=601115223700" target="_blank" rel="noopener noreferrer"
              className="btn-emerald py-4 justify-center mt-2"
            >
              <MessageSquare className="w-4 h-4" />Chat on WhatsApp
            </a>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 relative"
          >
            {/* Ambient Background Glow for the Form */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#34d399]/10 blur-[120px] rounded-full pointer-events-none" />
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  className="relative bg-[#020604]/80 border border-[#34d399]/30 rounded-3xl p-12 flex flex-col items-center text-center gap-6 shadow-[0_0_40px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden"
                >
                  {/* Subtle top border glow */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#34d399]/50 to-transparent" />

                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#34d399]/20 to-transparent border border-[#34d399]/40 flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.2)]">
                    <CheckCircle className="w-10 h-10 text-[#34d399]" />
                  </div>
                  <div>
                    <div className="text-3xl font-heading font-medium text-white mb-3">Priority Registration Secured</div>
                    <div className="text-white/60 text-[14px] font-sans font-light leading-relaxed max-w-sm">
                      Thank you for your interest. Our senior sales team will contact you shortly to coordinate your private viewing experience.
                    </div>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=601115223700" target="_blank" rel="noopener noreferrer" className="group relative w-full py-5 rounded-xl overflow-hidden bg-[#34d399] text-black font-sans text-[13px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:shadow-[0_0_25px_rgba(52,211,153,0.4)] flex justify-center mt-2">
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <div className="relative flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" /> Reach Us on WhatsApp
                    </div>
                  </a>
                  <button onClick={() => setSubmitted(false)} className="text-[10px] font-sans uppercase tracking-[0.2em] font-bold text-white/30 hover:text-white transition-colors mt-2">Submit another enquiry</button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="relative bg-[#020604]/80 border border-[#34d399]/30 rounded-3xl p-8 md:p-12 flex flex-col gap-8 shadow-[0_0_40px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden"
                  noValidate
                >
                  {/* Subtle top border glow */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#34d399]/50 to-transparent" />

                  <div className="flex flex-col gap-2 mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <div className="text-[10px] font-sans uppercase tracking-[0.4em] text-[#34d399] font-bold">Priority Access</div>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-heading font-medium text-white">Complete Your Registration</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                    <InputField label="Salutation">
                      <select value={form.salutation} onChange={(e) => set("salutation", e.target.value)} className={selectCls}>
                        {["Mr", "Ms", "Mrs", "Dr", "Dato", "Tan Sri"].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </InputField>
                    <InputField label="Full Name" required error={errors.name}>
                      <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="As per NRIC / Passport" className={inputCls + " sm:col-span-2"} />
                    </InputField>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
                    <InputField label="NRIC / Passport">
                      <input value={form.nric} onChange={(e) => set("nric", e.target.value)} placeholder="e.g. 950101-07-1234" className={inputCls} />
                    </InputField>
                    <InputField label="Nationality">
                      <select value={form.nationality} onChange={(e) => set("nationality", e.target.value)} className={selectCls}>
                        {nationalities.map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </InputField>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
                    <InputField label="Email" required error={errors.email}>
                      <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="your@email.com" className={inputCls} />
                    </InputField>
                    <InputField label="Phone Number" required error={errors.phone}>
                      <input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+60 12-345 6789" className={inputCls} />
                    </InputField>
                  </div>

                  <InputField label="Property Type Interest">
                    <div className="flex gap-3">
                      {["Residential", "Corporate", "Both"].map((t) => (
                        <button key={t} type="button" onClick={() => set("propertyType", t)}
                          className={`flex-1 py-4 rounded-xl text-[12px] font-sans uppercase tracking-[0.1em] font-bold border transition-all duration-300 ${form.propertyType === t ? "bg-[#34d399]/20 border-[#34d399] text-[#34d399] shadow-[0_0_20px_rgba(52,211,153,0.15)]" : "bg-[#0a0f0d] border-white/10 text-white/50 hover:border-white/30 hover:text-white hover:bg-white/[0.02]"}`}
                        >{t}</button>
                      ))}
                    </div>
                  </InputField>

                  <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
                    <InputField label="Unit Type" required error={errors.unitType}>
                      <select value={form.unitType} onChange={(e) => set("unitType", e.target.value)} className={selectCls}>
                        <option value="">Select unit type...</option>
                        {unitTypes.map((u) => <option key={u} value={u}>{u}</option>)}
                      </select>
                    </InputField>
                    <InputField label="Budget Range">
                      <select value={form.budget} onChange={(e) => set("budget", e.target.value)} className={selectCls}>
                        <option value="">Select range...</option>
                        {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </InputField>
                  </div>

                  <InputField label="How Did You Hear About Us">
                    <select value={form.hearAbout} onChange={(e) => set("hearAbout", e.target.value)} className={selectCls}>
                      <option value="">Select source...</option>
                      {hearAboutUs.map((h) => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </InputField>

                  <InputField label="Message / Specific Requirements">
                    <textarea
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                      rows={3}
                      placeholder="Tell us your preferred floor, view, move-in date or any other requirements..."
                      className={inputCls + " resize-none"}
                    />
                  </InputField>

                  {/* PDPA consent */}
                  <div className="flex items-start gap-4 mt-2 group border border-white/5 p-4 rounded-xl bg-white/[0.02]">
                    <button
                      type="button"
                      onClick={() => set("pdpa", !form.pdpa)}
                      className={`mt-1 w-6 h-6 rounded-md border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${form.pdpa ? "bg-[#34d399] border-[#34d399] shadow-[0_0_10px_rgba(52,211,153,0.5)]" : "bg-black border-white/30 hover:border-[#34d399]/60"}`}
                    >
                      {form.pdpa && <CheckCircle className="w-4 h-4 text-black" />}
                    </button>
                    <p className="text-[12px] font-sans font-light text-white/50 leading-relaxed">
                      I consent to Pavilion Damansara Heights collecting, using and disclosing my personal data in accordance with their <a href="https://www.paviliondamansaraheightscondo.com" target="_blank" rel="noopener noreferrer" className="text-[#34d399] font-medium hover:underline transition-all">Privacy Policy</a> and Malaysia&apos;s PDPA 2010. <span className="text-[#34d399]">*</span>
                    </p>
                  </div>
                  {errors.pdpa && <div className="flex items-center gap-1.5 text-red-400 text-[11px] -mt-3"><AlertCircle className="w-3 h-3" />{errors.pdpa}</div>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group relative w-full py-5 rounded-xl overflow-hidden bg-[#34d399] text-black font-sans text-[13px] uppercase tracking-[0.2em] font-bold disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-[0_0_25px_rgba(52,211,153,0.4)]"
                  >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <div className="relative flex items-center justify-center gap-2">
                      {submitting ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="60" strokeDashoffset="15" /></svg>
                          Submitting…
                        </>
                      ) : (
                        <><Send className="w-4 h-4" /> Secure Your Interest</>
                      )}
                    </div>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer className="relative mt-32 border-t border-[#34d399]/30 bg-[#020503] pt-16 sm:pt-24 pb-8 shadow-[0_-20px_40px_rgba(52,211,153,0.05)]">
        {/* Top Glow Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#34d399] to-transparent shadow-[0_0_20px_rgba(52,211,153,0.8)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-0">

            {/* Column 1: Brand */}
            <div className="lg:w-2/5 flex flex-col pr-0 lg:pr-12">
              <div className="text-3xl sm:text-4xl font-heading font-medium tracking-wide text-white mb-4">
                PAVILION <span className="text-[#34d399] italic font-light drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]">Damansara</span>
              </div>
              <div className="w-12 h-[1px] bg-[#34d399] mb-6 shadow-[0_0_5px_rgba(52,211,153,0.8)]" />
              <div className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-[0.4em] text-white/50 mb-6 font-semibold">
                <div className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
                Kuala Lumpur
              </div>
              <p className="text-[13px] font-sans font-light text-white/60 leading-relaxed max-w-sm">
                1,314 luxury freehold residences across 3 premium towers atop the 1 million sq.ft. Pavilion Lifestyle Mall. The definitive Beverly Hills of Kuala Lumpur.
              </p>
              <div className="mt-8 flex gap-3">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#34d399]/30 flex items-center justify-center hover:border-[#34d399] hover:bg-[#34d399]/10 hover:shadow-[0_0_15px_rgba(52,211,153,0.2)] transition-all duration-300 group"
                  >
                    <s.icon className="w-4 h-4 text-[#34d399]/70 group-hover:text-[#34d399] transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Vertical Separator 1 (Desktop Only) */}
            <div className="hidden lg:block w-[1px] bg-gradient-to-b from-transparent via-[#34d399]/20 to-transparent" />
            <div className="block lg:hidden h-[1px] w-full bg-gradient-to-r from-transparent via-[#34d399]/20 to-transparent" />

            {/* Column 2: Quick Links */}
            <div className="lg:w-1/4 flex flex-col px-0 lg:px-12">
              <h4 className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#34d399] font-bold mb-8 flex items-center gap-2">
                <Globe className="w-3 h-3" /> Navigation
              </h4>
              <ul className="flex flex-col gap-4">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="group flex items-center gap-3 text-[13px] font-sans font-light text-white/60 transition-colors duration-300 hover:text-white">
                      <div className="w-1.5 h-1.5 border border-[#34d399]/50 rotate-45 group-hover:bg-[#34d399] group-hover:border-[#34d399] group-hover:shadow-[0_0_8px_rgba(52,211,153,0.8)] transition-all duration-300" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vertical Separator 2 (Desktop Only) */}
            <div className="hidden lg:block w-[1px] bg-gradient-to-b from-transparent via-[#34d399]/20 to-transparent" />
            <div className="block lg:hidden h-[1px] w-full bg-gradient-to-r from-transparent via-[#34d399]/20 to-transparent" />

            {/* Column 3: Contact Details */}
            <div className="lg:w-1/3 flex flex-col pl-0 lg:pl-12">
              <h4 className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#34d399] font-bold mb-8 flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Connect With Us
              </h4>
              <div className="flex flex-col gap-6">
                <a href="tel:+601115223700" className="group flex items-center gap-4 text-white/60 hover:text-white transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#0a0f0d] border border-[#34d399]/30 flex items-center justify-center group-hover:border-[#34d399] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.15)] transition-all duration-300">
                    <Phone className="w-4 h-4 text-[#34d399]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#34d399]/80 font-semibold">Sales Line</span>
                    <span className="text-[14px] font-sans font-medium tracking-wide">+6011-1522 3700</span>
                  </div>
                </a>

                <a href="https://api.whatsapp.com/send?phone=601115223700" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-white/60 hover:text-white transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#0a0f0d] border border-[#34d399]/30 flex items-center justify-center group-hover:border-[#34d399] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.15)] transition-all duration-300">
                    <MessageSquare className="w-4 h-4 text-[#34d399]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#34d399]/80 font-semibold">WhatsApp</span>
                    <span className="text-[14px] font-sans font-medium tracking-wide">+6011 2880 8088</span>
                  </div>
                </a>

                <div className="group flex items-start gap-4 text-white/60 pt-2">
                  <div className="w-10 h-10 rounded-lg bg-transparent border border-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-white/40" />
                  </div>
                  <p className="text-[12px] font-sans font-light leading-relaxed max-w-[200px]">
                    Jalan Damansara, Damansara Heights,<br />50490 Kuala Lumpur
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Horizontal Separator */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#34d399]/20 to-transparent my-12" />

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pb-4">
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-white/50">
                Developer: Impian Ekspresi Sdn Bhd <span className="text-[#34d399]/70">(Pavilion Group)</span>
              </span>
              <span className="text-[10px] font-sans font-light tracking-wide text-white/30">
                © {new Date().getFullYear()} Pavilion Damansara Heights. All rights reserved.
              </span>
            </div>
            <div className="text-[9px] font-sans font-light tracking-wide text-white/30 text-center sm:text-right max-w-[280px] leading-relaxed">
              Renders and information are indicative only. All data subject to change without notice. PDPA 2010 compliant.
            </div>
          </div>

        </div>
      </footer>
    </section>
  );
}
