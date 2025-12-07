/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        aqua: {
          DEFAULT: '#00C2D1',
          50: '#E6F9FB',
          100: '#CCF2F6',
          200: '#99E5ED',
          300: '#66D8E4',
          400: '#33CBDB',
          500: '#00C2D1',
          600: '#009BA7',
          700: '#00747D',
          800: '#004D54',
          900: '#00262A'
        },
        coral: {
          DEFAULT: '#FF8FA3',
          50: '#FFF2F4',
          100: '#FFE5EA',
          200: '#FFCBD4',
          300: '#FFB1BF',
          400: '#FF97A9',
          500: '#FF8FA3',
          600: '#FF5B7A',
          700: '#FF2751',
          800: '#F20028',
          900: '#BE001F'
        },
        navy: {
          DEFAULT: '#073B4C',
          50: '#E8EDEF',
          100: '#D1DBDF',
          200: '#A3B7BF',
          300: '#75939F',
          400: '#476F7F',
          500: '#073B4C',
          600: '#062F3D',
          700: '#05232E',
          800: '#03171E',
          900: '#020B0F'
        },
        softWhite: '#FAFFFF',
        // Dark mode colors
        dark: {
          bg: '#0F172A',
          card: '#1E293B',
          surface: '#334155',
          text: '#F1F5F9',
          muted: '#94A3B8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '24px',
        '3xl': '28px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-soft': 'bounce-soft 1s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.7' }
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(0)' }
        }
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    },
  },
  plugins: [],
}