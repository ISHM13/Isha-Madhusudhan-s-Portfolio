/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg:      '#0F0F0F',
          surface: '#1A1A1A',
          accent:  '#D4A853',
          text:    '#F5F5F5',
          muted:   '#888888',
        },
      },
    },
  },
  plugins: [],
};
