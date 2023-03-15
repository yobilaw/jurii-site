/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: 'jit',
  content: ['./src/**/*.{js,ts,jsx,tsx}', 'node_modules/daisyui/dist/**/*.js', 'node_modules/react-daisyui/dist/**/*.js'],
  theme: {
    extend: {
      colors: {
        gray: {
          50: '#eef0f3',
          100: '#dde0e8',
          200: '#bbc2d0',
          300: '#9aa3b9',
          400: '#7885a1',
          500: '#56668a',
          600: '#45526e',
          700: '#343d53',
          800: '#222937',
          900: '#11141c',
        },
        yellow: {
          50: '#fff6e9',
          100: '#feeed4',
          200: '#fedda9',
          300: '#fdcb7d',
          400: '#fdba52',
          500: '#fca927',
          600: '#ca871f',
          700: '#ca871f',
          800: '#654410',
          900: '#322208',
        },
      },
      spacing: {
        '9/16': '56.25%',
        '3/4': '75%',
        '1/1': '100%',
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        '5xl': '3.25rem',
        '6xl': '4rem',
      },
      inset: {
        full: '100%',
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
        normal: '0',
        wide: '0.01em',
        wider: '0.02em',
        widest: '0.4em',
      },
      minWidth: {
        10: '2.5rem',
      },
      scale: {
        98: '.98',
      },
    },
    screens: {
      sm: '600px',
      md: '1024px',
      lg: '1440px',
      xl: '1920px',
    },
    fontFamily: {
      inter: ['Inter', 'sans-serif'],
      'architects-daughter': ['"Architects Daughter"', 'sans-serif'],
      yobii: ['Anek Telugu'],
    },
  },
  daisyui: {
    themes: [
      {
        yobii: {
          ...require('daisyui/src/colors/themes')['[data-theme=bumblebee]'],
          'color-scheme': 'dark',
          primary: '#fca927',
          'primary-content': '#212735',
          secondary: '#56668a',
          'secondary-content': '#ffffff',
          accent: '#ED9203',
          neutral: '#ffffff',
          'neutral-content': '#212735',
          'base-100': '#ffffff',
        },
      },
    ],
  },
  plugins: [require('daisyui')],
};
