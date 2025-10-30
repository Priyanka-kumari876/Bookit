/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0b5fff",
        dark: "#111827",
      },
      boxShadow: {
        card: "0 2px 6px rgba(16,24,40,0.04)",
        header: "0 1px 4px rgba(16,24,40,0.06)",
        active: "0 2px 6px rgba(11,95,255,0.12)",
      },
    },
  },
  plugins: [],
}
