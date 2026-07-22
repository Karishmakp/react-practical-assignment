export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 40px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        brand: {
          50: '#e6efff',
          100: '#cce0ff',
          300: '#6f9dff',
          500: '#0071dc',
          700: '#0051a8',
        },
        gold: {
          500: '#ffc220',
          600: '#e6a300',
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s ease infinite',
        fadeIn: 'fadeIn 0.35s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
