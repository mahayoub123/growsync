/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        brand: {
          50: '#f6f1fe', 100: '#ece0fc', 200: '#dcc6f9', 300: '#c4a0f4', 400: '#a974ec',
          500: '#8f4fe0', 600: '#7a35c9', 700: '#6425a8', 800: '#4a1a7d', 900: '#2e0f4f',
        },
      },
    },
  },
  plugins: [],
};
