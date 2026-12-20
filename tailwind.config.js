/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#070d24', 900: '#0a1230', 800: '#0f1b4a', 700: '#162766' },
        ice: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7' },
        frost: { 400: '#a78bfa', 500: '#8b7cf6', 600: '#7c6cf0' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        fall: { '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '0' }, '10%': { opacity: '.8' }, '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' } },
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: { float: 'float 6s ease-in-out infinite', fall: 'fall 12s linear infinite', fadeUp: 'fadeUp .5s ease both' },
    },
  },
  plugins: [],
}
