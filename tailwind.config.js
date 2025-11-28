/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    screens:{
      '2xs':'384px',
      'xs': '512px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors:{
        'nero-grey': '#191919'
      },
      animation:{
        'fadein' : 'fadein .15s linear',
        'flipright': 'flipright .15s linear',
        'flipleft': 'flipleft .15s linear',
        'scalein' : 'scalein .15s linear',
        'wiggle': "wiggle 0.5s ease-in-out infinite",
        'infinite-scroll': 'infinite-scroll 5s linear infinite',
      },
      keyframes:{
        'fadein': {
          '0%': {
            opacity: '0'
          },
          '100%': {
            opacity: '1'
          }
        },
       'flipright': {
          '0%': {
          transform: 'perspective(1000px) rotateY(100deg)',
          opacity: '0'
          },
          '100%':{
            transform: 'perspective(1000px) rotateY(0)',
            opacity: '1'
          }
        },
        'flipleft': {
          '0%': {
          transform: 'perspective(1000px) rotateY(-100deg)',
          opacity: '0'
          },
          '100%':{
            transform: 'perspective(1000px) rotateY(0)',
            opacity: '1'
          }
        },
        'scalein':{
          '0%':{
            opacity: '0',
            transform: 'scaleY(0.8)',
            transition: 'transform .12s cubic-bezier(0, 0, 0.2, 1), opacity .12s cubic-bezier(0, 0, 0.2, 1)'
          },
          '100%': {
            opacity: '1',
            transform: 'scaleY(1)'
          }
        },
        'wiggle': {
          "0%, 100%": {
            transform: "rotate(-5deg)",
          },
          "50%": {
            transform: "rotate(5deg)",
          },
        },
        'infinite-scroll': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' },
        }
      },
      fontFamily: {
        sans: ["Inter Variable", "sans-serif"],
        cal: ["Cal Sans", "sans-serif"],
        aboreto: ["Aboreto", "system-ui"],
        ram: ["Rammetto One", "system-ui"],
        right: ["Righteous", "system-ui"],
      },
    },
  },
  plugins: [require("tailwindcss-primeui")],
  darkMode: "selector",
}

