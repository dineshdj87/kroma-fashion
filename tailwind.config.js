/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        kroma: {
          black: '#111111',
          white: '#FFFFFF',
          cream: '#F7F3ED',
          beige: '#E9DFD2',
          grey: '#777777',
          greyLight: '#F4F4F4',
          lime: '#C7F464',
          orange: '#FF7448',
          yellow: '#FFD900',
          yellowDark: '#E6C400',
          green: '#018849',
          greenDark: '#016F3C',
          red: '#E02020',
        },
        kwabey: {
          yellow: '#FFD900',
          yellowLight: '#FFE600',
          green: '#018849',
          greenHover: '#016F3C',
          black: '#111111',
          dark: '#000000',
          gray: '#EFEFEF',
          grayLight: '#F8F9FA',
          muted: '#777777',
          border: '#E5E5E5',
        },
      },
      fontFamily: {
        display: ['"Montserrat"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Montserrat"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'tightest': '-0.06em',
        'widest-xl': '0.25em',
        'widest-2xl': '0.35em',
      },
      animation: {
        'ticker': 'ticker 30s linear infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      }
    },
  },
  plugins: [],
};
