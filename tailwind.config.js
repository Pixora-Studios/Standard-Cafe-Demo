const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          deep: "#0E0C0A",
          surface: "#1A1714",
        },
        primary: {
          accent: "#D4A853",
          highlight: "#E8C87A",
        },
        accent: {
          green: "#4A6741",
        },
        text: {
          primary: "#F5F0E8",
          muted: "#9C9489",
        },
        border: {
          subtle: "#2E2A25",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)"],
        body: ["var(--font-outfit)"],
        mono: ["var(--font-space-mono)"],
      },
    },
  },
  plugins: [],
};

export default config;
