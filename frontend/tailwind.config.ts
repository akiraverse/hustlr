import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      textColor: {
        extraLightBlue: '#E8F0FA',
        lightBlue: '#DCE7F6',
        mediumBlue: '#8CA8CF',
        darkBlue: '#3C69A8',
        extraDarkBlue: '#254A80',
      },
      colors: {
        extraLightBlue: '#E8F0FA',
        lightBlue: '#DCE7F6',
        mediumBlue: '#8CA8CF',
        darkBlue: '#3C69A8',
        extraDarkBlue: '#254A80',
      }
    },
  },
  plugins: [],
}

export default config
