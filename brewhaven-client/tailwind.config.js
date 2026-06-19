/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FDFBF7', // Clean warm white
        card: '#FFFFFF',       // Clean white for cards
        primary: '#4A3022',    // Deep Coffee Brown
        secondary: '#8C6239',  // Warm Caramel
        accent: '#D4B895',     // Soft Beige
        muted: '#5C4D43',      // Muted brown-grey for text
        textMain: '#2A1A12',   // Almost black for headings
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
