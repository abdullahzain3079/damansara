"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Location", href: "#location" },
  { label: "Units", href: "#units" },
  { label: "Facilities", href: "#facilities" },
  { label: "Concierge", href: "#concierge" },
  { label: "Gallery", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sections.forEach((sectionId) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(sectionId); },
        { threshold: 0.2, rootMargin: "-80px 0px -30% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    const handleScrollBottom = () => {
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 20) {
        setActiveSection(sections[sections.length - 1]);
      }
    };
    window.addEventListener("scroll", handleScrollBottom);

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", handleScrollBottom);
    };
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pt-4 sm:pt-6`}
      >
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
          <div className={`relative mx-auto transition-all duration-700 flex items-center justify-between px-0 sm:px-2 w-full ${scrolled ? "h-14 sm:h-16" : "h-14 sm:h-20"}`} >
            {/* Logo (Left) */}
            <div className="flex flex-1 justify-start">
              <Link href="#hero" className="flex items-center group relative z-50 transition-all duration-500 hover:scale-110 active:scale-95">
                {/* ── Logo Container (Transparent) ── */}
                <div className="relative w-40 sm:w-72 h-12 sm:h-24 flex flex-col justify-center items-center transition-all duration-700">
                  {/* Logo Image */}
                  <div className="relative w-full h-full">
                    <Image
                      src="/pdh_logo_1.png"
                      alt="Pavilion Damansara Heights Logo"
                      fill
                      sizes="(max-width: 640px) 160px, 288px"
                      className="object-contain transition-transform duration-700 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] group-hover:scale-105"
                      priority
                    />
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Links (Center) */}
            <div className="hidden lg:flex justify-center shrink-0">
              <div className={`flex items-center gap-1 xl:gap-4 px-4 py-1.5 rounded-full transition-all duration-700 ${scrolled ? "bg-white/95 backdrop-blur-xl border border-[#C49A38]/30 shadow-[0_8px_32px_rgba(196,154,56,0.15)] ring-1 ring-white/50" : "bg-transparent"}`}>
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setActiveSection(link.href.replace("#", ""))}
                      className={`relative px-4 xl:px-6 py-2.5 text-[9.5px] xl:text-[11px] font-sans uppercase tracking-[0.25em] font-semibold transition-colors duration-500 rounded-full overflow-hidden group whitespace-nowrap flex items-center justify-center ${isActive ? "text-black" : (scrolled ? "text-[#555555] hover:text-black" : "text-white/70 hover:text-white")
                        }`}
                    >
                      <span className="relative z-10 transition-transform duration-300 group-hover:scale-105">{link.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full z-0 bg-gradient-to-r from-[#C49A38] to-[#E3C275] shadow-[0_0_15px_rgba(196,154,56,0.5)]"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      {!isActive && (
                        <div className={`absolute inset-0 ${scrolled ? "bg-black/5" : "bg-[#C49A38]/15"} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0`} />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* CTA + Mobile Toggle (Right) */}
            <div className="flex flex-1 justify-end items-center gap-4">
              <a
                href="https://api.whatsapp.com/send?phone=601115223700&text=Hi%2C+I+am+interested+in+Pavilion+Damansara+Heights"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex relative items-center justify-center px-6 py-2.5 group transition-all duration-500 overflow-hidden rounded-full bg-transparent border border-[#C49A38] hover:bg-[#C49A38] hover:shadow-[0_0_20px_rgba(196,154,56,0.4)] hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-[#C49A38]/40 to-transparent transform -skew-x-12 group-hover:animate-[shine-sweep_1.5s_ease-in-out_infinite]" />
                <span className="relative z-10 flex items-center gap-2 text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-[#C49A38] group-hover:text-black transition-colors duration-500">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Book Viewing</span>
                </span>
              </a>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-full transition-all border ${scrolled ? "bg-white text-[#C49A38] border-white/30 hover:bg-white/90" : "bg-[#C49A38]/5 text-[#C49A38] border-[#C49A38]/15 backdrop-blur-md hover:bg-[#C49A38]/8"}`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-white/98 backdrop-blur-3xl flex items-center justify-center"
          >
            <motion.div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  initial={{ opacity: 0, y: 40, rotateX: -20 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 30 }}
                  className={`text-2xl sm:text-3xl font-heading font-medium tracking-wider hover:text-[#C49A38] transition-all duration-500 ${activeSection === link.href.replace("#", "") ? "text-[#C49A38] scale-105" : "text-[#666666]/80"
                    }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-8">
                <a
                  href="https://api.whatsapp.com/send?phone=601115223700&text=Hi%2C+I+am+interested+in+Pavilion+Damansara+Heights"
                  target="_blank"
                  className="btn-gold"
                >
                  <Phone className="w-4 h-4" />
                  Book Viewing
                </a>
              </div>
            </motion.div>
          </motion.div>
        )
        }
      </AnimatePresence>
    </>
  );
}
