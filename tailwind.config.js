/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        'glow': '0 0 20px rgba(132,0,255,0.25), 0 0 60px rgba(132,0,255,0.15)',
      },
      backgroundImage: {
        'mesh': "radial-gradient(1200px 800px at 10% 10%, rgba(132,0,255,0.15), transparent 40%), radial-gradient(1000px 800px at 90% 20%, rgba(0,153,255,0.12), transparent 40%), radial-gradient(800px 600px at 50% 90%, rgba(0,255,170,0.10), transparent 40%)"
      }
    },
  },
  plugins: []
}
