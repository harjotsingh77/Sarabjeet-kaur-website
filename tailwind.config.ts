import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAF8F4',
        card: '#FFFFFF',
        ink: '#111111',
        muted: '#5C5C5C',
        border: '#E7E3DC',
        accent: '#7A8B57',
        'accent-hover': '#6C7D4A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '28px',
        btn: '16px',
        img: '32px',
        input: '16px',
        badge: '999px',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(17, 17, 17, 0.04)',
        premium: '0 20px 40px -15px rgba(17, 17, 17, 0.05)',
        card: '0 2px 16px rgba(17, 17, 17, 0.02)',
        glass: '0 8px 32px 0 rgba(17, 17, 17, 0.02)',
      },
      keyframes: {
        'count-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'line-grow': {
          '0%': { height: '0%' },
          '100%': { height: '100%' },
        },
      },
      animation: {
        'count-up': 'count-up 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.65s cubic-bezier(.22,1,.36,1) forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'line-grow': 'line-grow 1s ease-out forwards',
      },
    },
  },
  plugins: [],
} satisfies Config
