import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        bone: "var(--bone)",
        dim: "var(--dim)",
        muted: "var(--muted)",
        amber: "var(--amber)",
        rust: "var(--rust)",
        ember: "var(--ember)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        cond: ["var(--font-cond)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        cta: ["var(--font-cta)", "sans-serif"],
      },
      transitionTimingFunction: {
        out3: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
