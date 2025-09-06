/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        phantom: {
          primary: '#AB9FF2',
          secondary: '#8B5CF6',
          dark: '#1A1B23',
          darker: '#0F0F14',
          gray: '#2A2D3A',
          'gray-light': '#3C3F4E',
          'gray-lighter': '#4A4D5C',
          text: '#FFFFFF',
          'text-secondary': '#9CA3AF'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'phantom': '0 4px 20px rgba(171, 159, 242, 0.1)'
      }
    },
  },
  plugins: [],
}