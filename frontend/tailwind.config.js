/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0F1B3D', 700: '#27345A', 600: '#3B4770', 500: '#5B6785', 400: '#8A94AD', 200: '#D9DEEA', 100: '#E8ECF4' },
        brand: { 50: '#EEF0FF', 100: '#DDE1FF', 500: '#3D4DF5', 600: '#2F3DD8', 700: '#2531AD' },
        mint: { 50: '#E6FAF5', 500: '#14C8A8', 700: '#0B8F77' },
        marigold: { 50: '#FFF6E0', 400: '#FFB627', 700: '#9A6700' },
        coral: { 50: '#FDECEF', 500: '#F0516D', 700: '#B3243F' },
        fog: '#F3F5FB',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        track: { '0%': { width: '0%' }, '100%': { width: '100%' } },
        'dot-on': { to: { backgroundColor: '#14C8A8', borderColor: '#14C8A8', color: '#ffffff' } },
        'slide-in': { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        'toast-in': { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        'fade-in': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
      },
      animation: {
        track: 'track 2.4s cubic-bezier(.65,0,.35,1) forwards',
        'dot-on': 'dot-on .35s ease forwards',
        'slide-in': 'slide-in .28s cubic-bezier(.2,.8,.2,1)',
        'toast-in': 'toast-in .22s ease-out',
        'fade-in': 'fade-in .2s ease-out',
      },
    },
  },
  plugins: [],
};
