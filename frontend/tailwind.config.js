/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          light: '#f6f1e8',
          DEFAULT: '#d7c9aa',
          dark: '#8c7b6a',
          forest: '#4f6f52',
          deep: '#2f3e46',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-texture':
          'radial-gradient(circle at top left, rgba(79,111,82,0.25), transparent 45%), radial-gradient(circle at bottom right, rgba(215,201,170,0.35), transparent 50%)',
      },
    },
  },
  plugins: [],
};
