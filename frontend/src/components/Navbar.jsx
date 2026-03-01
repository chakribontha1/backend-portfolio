/**
 * Navbar — sticky top nav with scroll-aware glass effect.
 * Collapses to hamburger on mobile.
 */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    setActive(href);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-cyan/10 shadow-cyan" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Name */}
        <a href="#hero" className="flex items-center gap-2 group" aria-label="Home">
          <div className="w-8 h-8 border border-cyan/60 flex items-center justify-center group-hover:bg-cyan/10 transition-colors duration-200">
            <span className="text-cyan font-mono text-sm font-bold">BC</span>
          </div>
          <span className="font-display font-700 text-text-primary hidden sm:block">
            Bontha <span className="text-cyan">Chakri</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }, i) => (
            <motion.a
              key={href}
              href={href}
              onClick={() => handleNav(href)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              className={`relative px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors duration-200 ${
                active === href ? "text-cyan" : "text-text-secondary hover:text-cyan"
              }`}
            >
              <span className="text-cyan/50 mr-1">{String(i + 1).padStart(2, "0")}.</span>
              {label}
              {active === href && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-0 right-0 h-px bg-cyan"
                />
              )}
            </motion.a>
          ))}
          <a
            href="mailto:chakribontha9@gmail.com"
            className="btn-primary ml-4 py-2 px-4 text-xs"
          >
            <span>Hire Me</span>
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-px w-6 bg-cyan transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-px w-6 bg-cyan transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-cyan transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass border-t border-cyan/10 overflow-hidden"
          >
            <nav className="px-6 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map(({ label, href }, i) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => handleNav(href)}
                  className="py-3 font-mono text-sm text-text-secondary hover:text-cyan border-b border-border/40 transition-colors duration-200"
                >
                  <span className="text-cyan/50 mr-2">{String(i + 1).padStart(2, "0")}.</span>
                  {label}
                </a>
              ))}
              <a
                href="mailto:chakribontha9@gmail.com"
                className="btn-primary mt-3 text-center justify-center"
              >
                <span>Hire Me</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
