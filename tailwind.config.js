/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF9966',
        'primary-dark': '#E8854F',
        secondary: '#FFB347',
        bg: '#FFF5E6',
        card: '#FFFFFF',
        'text-main': '#4A3728',
        'text-sub': '#8B7355',
        success: '#7EC8A0',
        accent: {
          pink: '#FFB5C2',
          purple: '#C9B1FF',
          blue: '#87CEEB',
          green: '#B5E8CC',
        },
      },
      borderRadius: {
        'card': '16px',
        'btn': '8px',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
