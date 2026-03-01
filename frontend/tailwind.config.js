/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // ── Custom Color Palette ───────────────────────────
      colors: {
        void: "#04080F",       // Deepest background
        deep: "#0A1628",       // Card / surface background
        surface: "#0F2040",    // Elevated surface
        border: "#1A3050",     // Subtle borders
        cyan: {
          DEFAULT: "#00D9FF",  // Primary accent
          dim: "#007A8C",      // Muted accent
          glow: "#00D9FF40",   // Glow effect (25% opacity)
        },
        amber: {
          DEFAULT: "#FF6B35",  // Secondary accent
          dim: "#8C3A1D",
        },
        text: {
          primary: "#E8F4F8",  // Main text
          secondary: "#7A9AB5", // Muted text
          dim: "#3A5A72",      // Very muted
        },
      },

      // ── Typography ─────────────────────────────────────
      fontFamily: {
        display: ["'Syne'", "sans-serif"],     // Headings — bold, geometric
        body: ["'DM Sans'", "sans-serif"],     // Body text — clean, readable
        mono: ["'JetBrains Mono'", "monospace"], // Code labels
      },

      // ── Animations ─────────────────────────────────────
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "scan-line": "scanLine 8s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px #00D9FF20" },
          "50%": { boxShadow: "0 0 40px #00D9FF60" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },

      // ── Spacing ────────────────────────────────────────
      spacing: {
        "section": "7rem",
      },

      // ── Box Shadows ────────────────────────────────────
      boxShadow: {
        "cyan": "0 0 30px #00D9FF30",
        "cyan-lg": "0 0 60px #00D9FF40",
        "card": "0 4px 24px rgba(0,0,0,0.4)",
        "card-hover": "0 8px 40px rgba(0,217,255,0.15)",
      },
    },
  },
  plugins: [],
};
