/**
 * Hero Section — Full-screen landing with 3D canvas background.
 * Contains: name, title, CTA buttons, social links, scroll indicator.
 */
import { motion } from "framer-motion";
import Hero3D from "./Hero3D";

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/chakribontha", icon: "GH" },
  { label: "LinkedIn", href: "https://linkedin.com/in/chakribontha", icon: "LI" },
  { label: "LeetCode", href: "https://leetcode.com/chakribontha", icon: "LC" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* 3D Canvas */}
      <Hero3D />

      {/* Radial glow behind text */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(0,217,255,0.08) 0%, transparent 70%)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <motion.div variants={container} initial="hidden" animate="show">

          {/* Greeting label */}
          <motion.p variants={item} className="section-label mb-4">
            <span className="text-cyan">▹</span> Hello, World. I'm
          </motion.p>

          {/* Name */}
          <motion.h1 variants={item} className="heading-xl text-text-primary mb-2">
            Bontha{" "}
            <span className="text-gradient">Chakri</span>
          </motion.h1>

          {/* Title / Role */}
          <motion.div variants={item} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-amber" />
            <h2 className="font-mono text-lg text-text-secondary tracking-wide">
              Full-Stack Software Engineer
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={item}
            className="font-body text-text-secondary max-w-xl leading-relaxed mb-8 text-lg"
          >
            Building scalable, cloud-ready web applications with{" "}
            <span className="text-cyan">React</span>,{" "}
            <span className="text-cyan">Node.js</span>, and{" "}
            <span className="text-cyan">AWS</span>. Solved{" "}
            <span className="text-amber font-medium">1000+ DSA problems</span> &{" "}
            Global Rank <span className="text-amber font-medium">320</span> in TCS CodeVita.
          </motion.p>

          {/* Stats row */}
          <motion.div variants={item} className="flex flex-wrap gap-6 mb-10">
            {[
              { value: "2+", label: "Years Experience" },
              { value: "1K+", label: "DSA Problems" },
              { value: "28%", label: "API Perf Boost" },
              { value: "#320", label: "TCS CodeVita" },
            ].map(({ value, label }) => (
              <div key={label} className="border-l-2 border-cyan pl-3">
                <div className="font-display font-800 text-2xl text-cyan glow-text-cyan">{value}</div>
                <div className="font-mono text-xs text-text-secondary uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-4 mb-12">
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="mailto:chakribontha9@gmail.com"
              className="btn-ghost border border-border hover:border-cyan/40"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Get In Touch</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={item} className="flex items-center gap-4">
            <span className="font-mono text-xs text-text-dim tracking-widest uppercase">Find me on</span>
            <div className="h-px flex-1 max-w-12 bg-border" />
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 border border-border flex items-center justify-center font-mono text-xs text-text-secondary hover:text-cyan hover:border-cyan transition-all duration-200 hover:shadow-cyan"
                >
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="font-mono text-xs text-text-dim tracking-widest">SCROLL</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-cyan/60 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
