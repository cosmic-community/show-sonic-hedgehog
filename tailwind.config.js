/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sonic: {
          blue: '#1e5eff',
          deep: '#0a1a5c',
          red: '#e4002b',
          yellow: '#ffd000',
          ink: '#0b0d17',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Bangers', 'Impact', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        comic: '6px 6px 0 0 #0b0d17',
        'comic-sm': '3px 3px 0 0 #0b0d17',
      },
      keyframes: {
        panelIn: {
          '0%': { opacity: '0', transform: 'translateX(60px) skewX(-6deg)' },
          '100%': { opacity: '1', transform: 'translateX(0) skewX(0)' },
        },
        speed: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '-200% 0%' },
        },
        pop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '70%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'panel-in': 'panelIn 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.2) both',
        speed: 'speed 1.2s linear infinite',
        pop: 'pop 0.5s ease-out both',
      },
    },
  },
  plugins: [],
}