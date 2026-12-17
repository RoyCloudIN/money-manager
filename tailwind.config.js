/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#EBEFD0",
        surface: "#FFFFFF",
        textPrimary: "#085F63",
        textSecondary: "#085F63B3",
        primary: "#32DBC6",
        onPrimary: "#085F63",
        accent: "#49BEB7",
        expense: "#C0392B",
        income: "#085F63",
        border: "#085F631F",
      },
    },
  },
  plugins: [],
};
