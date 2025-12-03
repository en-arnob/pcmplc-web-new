/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Important for all your source files
  ],
  theme: {
    extend: {
      fontFamily: {
        fancy: ['Galada', 'cursive'],
        body: ['"Anek Bangla"', 'sans-serif'],
        sans: ['"Anek Bangla"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
