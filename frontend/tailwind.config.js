/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'cyber-black': '#0a0b10',
          'cyber-green': '#00ff41', // Matrix Green
          'cyber-purple': '#bc13fe', // Neon Purple
          'cyber-red': '#ff3131',
        },
        fontFamily: {
          'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        },
        boxShadow: {
          'neon-green': '0 0 5px #00ff41, 0 0 20px #00ff41',
          'neon-purple': '0 0 5px #bc13fe, 0 0 20px #bc13fe',
        }
      },
    },
    plugins: [],
  }