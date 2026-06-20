/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(72px, 8vw, 140px)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      colors: {
        brand: {
          blue: '#2563EB',
          dark: '#111827',
          darker: '#1F2937',
          warm: '#A58C72',
        },
      },
      boxShadow: {
        'promo': '0 20px 60px rgba(0,0,0,.15)',
        'nav-left': '0 8px 40px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
