/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // AquaChopper Brand Colors
        'aqua': {
          DEFAULT: '#00C2D1',
          light: '#33d1de',
          dark: '#00a3b0',
        },
        'coral': {
          DEFAULT: '#FF8FA3',
          light: '#ffb3c1',
          dark: '#ff6b85',
        },
        'navy': {
          DEFAULT: '#073B4C',
          light: '#0a5a73',
        },
        'soft-white': '#FAFFFF',
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '28px',
      },
      boxShadow: {
        'aqua': '0 4px 14px rgba(0, 194, 209, 0.35)',
        'aqua-lg': '0 6px 20px rgba(0, 194, 209, 0.45)',
        'coral': '0 4px 14px rgba(255, 143, 163, 0.35)',
        'card': '0 2px 8px rgba(7, 59, 76, 0.08)',
        'card-md': '0 4px 16px rgba(7, 59, 76, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 1.5s ease-in-out infinite',
        'spin-slow': 'spin 1s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
