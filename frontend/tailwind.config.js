/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B3D91',
        accent: '#E6A12C',
        neutral: {
          50: '#F8F9FA',
          900: '#212529',
        },
        success: '#2D9C4A',
      },
      fontFamily: {
        cairoBold: ['Cairo', 'sans-serif'],
        cairoReg: ['Cairo', 'sans-serif'],
        notoKufi: ['Noto Kufi Arabic', 'sans-serif'],
        notoSans: ['Noto Sans Arabic', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
