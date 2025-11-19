
/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        yellow: '#F6C85F',
        beige: '#FFF7E6',
        'deep-orange': '#D9643E',
        'dark-text': '#2B2B2B',
        'soft-neutral': '#E6D8C3',
      },
      fontFamily: {
        sans: ['var(--font-quicksand)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
