
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./shared-ui/**/*.{js,ts,jsx,tsx}",
    "./user-panel/**/*.{js,ts,jsx,tsx}",
    "./web-admin/**/*.{js,ts,jsx,tsx}",
    "./public-website/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#17365D",
        gold: "#8C6A1F",
        cream: "#F7F1E3",
      },
    },
  },
  plugins: [],
};
