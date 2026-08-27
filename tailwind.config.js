/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#f5c443',
          dim: '#9e791b',
        },
        moba: {
          blue: '#3aa0e0',
          red: '#e0463a',
          panel: '#0b0f19ee',
          edge: '#273046',
        }
      }
    },
  },
  plugins: [],
};
