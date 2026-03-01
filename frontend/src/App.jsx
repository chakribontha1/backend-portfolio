/**
 * App.jsx — Root component.
 * Composes all sections in order; no client-side router needed for SPA portfolio.
 */
import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Subtle scan-line overlay across entire page
function ScanLine() {
  return (
    <div
      className="fixed top-0 left-0 right-0 h-px z-50 opacity-20 pointer-events-none"
      style={{
        background: "linear-gradient(90deg, transparent, #00D9FF, transparent)",
        animation: "scanLine 8s linear infinite",
      }}
      aria-hidden="true"
    />
  );
}

// Gradient divider between sections
function SectionDivider() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-void relative">
      {/* Ambient background glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, rgba(0,217,255,0.04) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(255,107,53,0.03) 0%, transparent 50%)
          `,
        }}
      />

      <ScanLine />
      <Navbar />

      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
