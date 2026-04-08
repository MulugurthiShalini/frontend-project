/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        admin: '#2563eb',
        farmer: '#16a34a',
        buyer: '#9333ea',
      },
    },
  },
  plugins: [],
}
