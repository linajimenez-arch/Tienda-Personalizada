/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: '#03010F',
        'ink-soft': '#141414',
        lime: '#DDF855',
        'green-trust': '#28A957',
        'green-deep': '#0A7D31',
        purple: '#7061F0',
        hair: '#E5E5E5',
        'hair-strong': '#D6D6D6',
        cloud: '#F9F9F9',
      },
      maxWidth: {
        shell: '1440px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.06)',
        soft: '0 10px 30px rgba(0,0,0,0.08)',
        chat: '0 24px 64px rgba(0,0,0,0.28)',
      },
    },
  },
  plugins: [],
};
