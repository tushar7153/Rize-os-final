/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // blue-600
        secondary: '#fb923c', // orange-400
        accent: '#22c55e', // green-500
        background: '#f1f5f9', // slate-100
        surface: '#ffffff', // white
        muted: '#64748b', // slate-500
      },
      fontFamily: {
        display: ['Poppins', 'Montserrat', 'Arial', 'sans-serif'],
        body: ['Inter', 'Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}