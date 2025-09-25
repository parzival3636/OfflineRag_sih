module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#3B82F6', // Blue-500
          600: '#2563EB', // Blue-600
        },
      },
    },
  },
  plugins: [],
  // Enable modern features
  future: {
    hoverOnlyWhenSupported: true,
  },
}