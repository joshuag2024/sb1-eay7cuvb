/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6EEF4',
          100: '#CCDDE9',
          200: '#99BBD3',
          300: '#6699BD',
          400: '#3377A7',
          500: '#0A3D62', // Deep Sapphire Blue
          600: '#083152',
          700: '#062541',
          800: '#041831',
          900: '#020C20',
        },
        secondary: {
          50: '#F2F8FB',
          100: '#E6F1F6',
          200: '#CDE3ED',
          300: '#B4D5E4',
          400: '#86C5DA', // Soft Sky Blue
          500: '#5BB5D1',
          600: '#4991A7',
          700: '#376D7D',
          800: '#244854',
          900: '#12242A',
        },
        accent: {
          50: '#FFF8E6',
          100: '#FFF1CC',
          200: '#FFE299',
          300: '#FFD466',
          400: '#FFC733',
          500: '#FFC107', // Golden Amber
          600: '#CC9A06',
          700: '#997404',
          800: '#664D03',
          900: '#332701',
        },
        neutral: {
          50: '#FFFFFF',
          100: '#F5EFE6', // Warm Beige
          200: '#E6DFD6',
          300: '#D6CFC6',
          400: '#C7BFB6',
          500: '#B8AFA6',
          600: '#938C85',
          700: '#6E6964',
          800: '#494643',
          900: '#343A40', // Charcoal Gray
        }
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
      boxShadow: {
        'neu': '20px 20px 60px #d1d9e6, -20px -20px 60px #ffffff',
        'neu-sm': '10px 10px 30px #d1d9e6, -10px -10px 30px #ffffff',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #0A3D62 0%, #86C5DA 100%)',
        'gradient-accent': 'linear-gradient(135deg, #FFC107 0%, #F5EFE6 100%)',
      }
    },
  },
  plugins: [],
};