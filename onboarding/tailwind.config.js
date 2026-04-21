/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFBF5',
        'cream-dark': '#F5EFE6',
        terracotta: '#C85D3B',
        'terracotta-light': '#F5D9CF',
        'terracotta-dark': '#A84830',
        coral: '#F07060',
        'coral-light': '#FDE4DF',
        amber: '#E8A020',
        'amber-light': '#FDE8B8',
        'warm-dark': '#2D1B0E',
        'warm-mid': '#6B4C38',
        'warm-muted': '#9C8878',
        'warm-border': '#E8DDD4',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-from-right': 'slideFromRight 0.38s cubic-bezier(0.4,0,0.2,1) forwards',
        'slide-from-left': 'slideFromLeft 0.38s cubic-bezier(0.4,0,0.2,1) forwards',
        'pop-in': 'popIn 0.22s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'fade-up': 'fadeUp 0.4s ease-out forwards',
        'progress-fill': 'progressFill 0.5s ease-out forwards',
      },
      keyframes: {
        slideFromRight: {
          '0%': { transform: 'translateX(48px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideFromLeft: {
          '0%': { transform: 'translateX(-48px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        popIn: {
          '0%': { transform: 'scale(0.92)', opacity: '0.6' },
          '60%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      boxShadow: {
        card: '0 4px 24px rgba(44, 27, 14, 0.08)',
        'card-hover': '0 8px 32px rgba(200, 93, 59, 0.14)',
        'card-selected': '0 4px 20px rgba(200, 93, 59, 0.3)',
      },
    },
  },
  safelist: [
    'bg-green-100', 'text-green-700', 'border-green-200', 'bg-green-500',
    'bg-orange-100', 'text-orange-700', 'border-orange-200', 'bg-orange-500',
    'bg-violet-100', 'text-violet-700', 'border-violet-200', 'bg-violet-500',
    'bg-blue-100', 'text-blue-700', 'border-blue-200', 'bg-blue-500',
    'bg-teal-100', 'text-teal-700', 'border-teal-200', 'bg-teal-500',
    'bg-pink-100', 'text-pink-700', 'border-pink-200', 'bg-pink-500',
    'bg-rose-100', 'text-rose-700', 'border-rose-200', 'bg-rose-500',
    'bg-sky-100', 'text-sky-700', 'border-sky-200', 'bg-sky-500',
    'bg-amber-100', 'text-amber-700', 'border-amber-200', 'bg-amber-500',
    'bg-red-100', 'text-red-700', 'border-red-200', 'bg-red-500',
    'bg-emerald-100', 'text-emerald-700', 'border-emerald-200', 'bg-emerald-500',
    'bg-yellow-100', 'text-yellow-700', 'border-yellow-200', 'bg-yellow-500',
  ],
  plugins: [],
}
