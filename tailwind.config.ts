import type { Config } from "tailwindcss";

// Design direction: "kitchen ticket" — the visual language of a printed KOT slip
// and a spice-tin label, not a generic SaaS dashboard. Cool stone background
// (not the cream+terracotta AI default), ink-charcoal text, marigold as the
// single working accent, tamarind red reserved for void/danger only.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#221D1A",        // primary text / nav
        stone: "#F1F0EC",      // page background — cool, not cream
        paper: "#FFFFFF",      // cards, tickets
        marigold: {
          DEFAULT: "#DB9A2C",  // single accent — CTAs, active states
          dark: "#A8721B",
          light: "#F3DDA9",
        },
        tamarind: {
          DEFAULT: "#B23A2E",  // void / danger only
          light: "#F3D9D6",
        },
        curry: {
          DEFAULT: "#4F7942",  // served / success only
          light: "#DCE8D3",
        },
        line: "#DEDBD2",       // hairline borders
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        ticket: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
