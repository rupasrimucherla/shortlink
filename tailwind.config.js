/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f0',
          100: '#dbefdc',
          200: '#bde0be',
          300: '#93ca96',
          400: '#68b06c',
          500: '#4a964e',
          600: '#2E7D32', // primary
          700: '#276c2c',
          800: '#235626',
          900: '#1e4721',
        },
        secondary: {
          50: '#f8f5f3',
          100: '#efe8e4',
          200: '#e1d3cb',
          300: '#cdb9ad',
          400: '#b49b8a',
          500: '#9f8472',
          600: '#8D6E63', // secondary
          700: '#75594f',
          800: '#624b42',
          900: '#533f38',
        },
        accent: {
          50: '#fff9e6',
          100: '#fef0c7',
          200: '#fee099',
          300: '#fdcf66',
          400: '#fcc033',
          500: '#FFB300', // accent
          600: '#e69100',
          700: '#b37100',
          800: '#805100',
          900: '#664000',
        },
        success: {
          500: '#4CAF50',
        },
        warning: {
          500: '#FF9800',
        },
        error: {
          500: '#F44336',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};