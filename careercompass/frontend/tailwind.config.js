/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          PRIMARY: '#4338CA',
          tint: '#EEF2FF',
          600: '#4338CA',
          700: '#3730A3',
        },
        blue: {
          ROYAL: '#2563EB',
          600: '#2563EB',
        },
        navy: {
          DARK: '#172554',
          900: '#172554',
        },
        slate: {
          TEXT: '#64748B',
        },
        emerald: {
          SUCCESS: '#10B981',
        },
        purple: {
          ACCENT: '#8B5CF6',
          tint: '#F5F3FF',
        },
        bgsoft: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'hero': '20px',
        'btn': '10px',
      }
    },
  },
  plugins: [],
}
