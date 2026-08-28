/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          deep: '#050505',
          surface: '#121212',
          overlay: 'rgba(5, 5, 5, 0.8)',
        },
        cyan: {
          DEFAULT: '#00F0FF',
          dim: 'rgba(0, 240, 255, 0.5)',
          glow: 'rgba(0, 240, 255, 0.3)',
        },
        gold: {
          DEFAULT: '#D4AF37',
          dim: '#AA8C2C',
          border: 'rgba(212, 175, 55, 0.3)',
        },
        text: {
          main: '#E0E0E0',
          muted: '#9CA3AF',
        },
        error: '#EF4444',
        success: '#10B981',
      },
      fontFamily: {
        display: ['Oswald', 'Impact', 'sans-serif'],
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '4px',
        md: '8px',
      },
      boxShadow: {
        'glow-cyan': '0 0 15px rgba(0, 240, 255, 0.3)',
        'glow-gold': '0 0 15px rgba(212, 175, 55, 0.3)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 240, 255, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.5)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
