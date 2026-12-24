/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#F7F4ED',
          elevated: '#EFECE4',
          border: '#DDD6C7',
        },
        carbon: {
          DEFAULT: '#0E1015',
          elevated: '#161922',
          border: '#272C38',
        },
        terracotta: {
          DEFAULT: '#D95D39',
          hover: '#C04A28',
        },
        cobalt: {
          DEFAULT: '#2563EB',
          bright: '#4F8BFF',
        },
        emeraldLive: '#10B981',
      },
    },
  },
  plugins: [],
};
