"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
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
          <div className={`relative mx-auto rounded-full transition-all duration-700 flex items-center justify-between px-4 sm:px-8 h-16 sm:h-20 ${scrolled ? "bg-black/70 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] w-full max-w-[1400px]" : "bg-transparent w-full"
            }`}
          >
            {/* Logo (Left) */}
            <div className="flex flex-1 justify-start">
              <Link href="#hero" className="flex items-center gap-3 group relative z-50">
                <div className="flex flex-col">
                  <div className="text-sm sm:text-base font-sans font-bold tracking-[0.3em] text-white group-hover:text-[#34d399] transition-colors duration-500 flex items-center gap-2">
                    PAVILION <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] shadow-[0_0_10px_#34d399]" />
                  </div>
                  <div className="text-[8px] sm:text-[9px] uppercase tracking-[0.5em] text-white/40 group-hover:text-white/70 transition-colors duration-500 font-sans mt-0.5">
                    Damansara Heights
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Links (Center) */}
            <div className="hidden lg:flex justify-center shrink-0 px-4">
              <div className="flex items-center gap-1 xl:gap-2 px-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 p-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setActiveSection(link.href.replace("#", ""))}
                      className={`relative px-4 xl:px-5 py-2.5 text-[9px] xl:text-[10px] font-sans uppercase tracking-[0.2em] font-semibold transition-colors duration-500 rounded-full overflow-hidden group whitespace-nowrap ${isActive ? "text-black" : "text-white/60 hover:text-white"
                        }`}
                    >
                      <span className="relative z-10">{link.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 bg-[#34d399] rounded-full z-0"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      {!isActive && (
                        <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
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
                className="hidden md:inline-flex relative items-center justify-center px-6 py-2.5 group transition-all duration-500 overflow-hidden backdrop-blur-md rounded-full bg-white/5 border border-[#34d399]/40 shadow-[0_0_20px_rgba(52,211,153,0.1)] hover:bg-[#34d399] hover:border-[#34d399] hover:shadow-[0_0_40px_rgba(52,211,153,0.4)] hover:-translate-y-0.5"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#34d399]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-[#34d399]/40 to-transparent transform -skew-x-12 group-hover:animate-[shine-sweep_1.5s_ease-in-out_infinite]" />
                <span className="relative z-10 flex items-center gap-2 text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-[#34d399] group-hover:text-black transition-colors duration-500">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Book Viewing</span>
                </span>
              </a>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-[#34d399] rounded-full hover:bg-white/10 transition-all bg-white/5 border border-white/10 backdrop-blur-md"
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
            className="fixed inset-0 z-[85] bg-black/98 backdrop-blur-3xl flex items-center justify-center"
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
                  className={`text-2xl sm:text-3xl font-heading font-medium tracking-wider hover:text-[#34d399] transition-all duration-500 ${activeSection === link.href.replace("#", "") ? "text-[#34d399] scale-105" : "text-white/50"
                    }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-8">
                <a
                  href="https://api.whatsapp.com/send?phone=601115223700&text=Hi%2C+I+am+interested+in+Pavilion+Damansara+Heights"
                  target="_blank"
                  className="btn-emerald"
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
