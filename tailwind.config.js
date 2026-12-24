/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        "jm-ink": "#161210",
        "jm-paper": "#F4F1E8",
        "jm-accent": "#FF6B4A",
        "jm-on-accent": "#2A0D05",
        canvas: "var(--jm-canvas)",
        surface: "var(--jm-surface)",
        recessed: "var(--jm-surface-recessed)",
        rule: "var(--jm-border)",
        ink: "var(--jm-text)",
        muted: "var(--jm-text-muted)",
        accent: "var(--jm-accent)",
        "accent-text": "var(--jm-accent-text)",
        "on-accent": "var(--jm-on-accent)",
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        card: "16px",
        panel: "12px",
        btn: "10px",
        chip: "6px",
      },
      maxWidth: {
        wayfinder: "1180px",
        reading: "760px",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
  ],
};
