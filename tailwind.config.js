/** @type {import('tailwindcss').Config} */
const neonSuperhero = {
  dark: '#070b1a',
  magenta: '#ff2d95',
  cyan: '#00e5ff',
  yellow: '#ffe600',
}

const gray = {
  50: '#f4f8ff',
  100: '#d9e6ff',
  200: '#b7c7f4',
  300: '#93a5d0',
  400: '#7180a7',
  500: '#4c587d',
  600: '#323a5c',
  700: '#1f2744',
  800: '#111832',
  900: neonSuperhero.dark,
  950: '#040711',
}

const cyan = {
  50: '#e6fcff',
  100: '#b8f6ff',
  200: '#7aefff',
  300: '#39e9ff',
  400: neonSuperhero.cyan,
  500: neonSuperhero.cyan,
  600: '#00b7d6',
  700: '#0089a6',
  800: '#075d73',
  900: '#0a3444',
  950: '#061d2c',
}

const magenta = {
  50: '#fff0f8',
  100: '#ffd6ec',
  200: '#ffa8d7',
  300: '#ff73bd',
  400: '#ff48a7',
  500: neonSuperhero.magenta,
  600: '#e90077',
  700: '#ba005e',
  800: '#870748',
  900: '#560b31',
  950: '#320219',
}

const yellow = {
  50: '#fffde6',
  100: '#fff9b8',
  200: '#fff47a',
  300: '#ffee38',
  400: neonSuperhero.yellow,
  500: neonSuperhero.yellow,
  600: '#d6bd00',
  700: '#a68e00',
  800: '#735f08',
  900: '#443707',
  950: '#251e02',
}

module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      inherit: 'inherit',
      current: 'currentColor',
      transparent: 'transparent',
      black: '#000000',
      white: '#ffffff',
      gray,
      slate: gray,
      zinc: gray,
      neutral: gray,
      stone: gray,
      blue: cyan,
      sky: cyan,
      cyan,
      teal: cyan,
      emerald: cyan,
      green: cyan,
      indigo: magenta,
      violet: magenta,
      purple: magenta,
      fuchsia: magenta,
      pink: magenta,
      rose: magenta,
      red: magenta,
      orange: yellow,
      amber: yellow,
      yellow,
      neon: neonSuperhero,
    },
    extend: {
      boxShadow: {
        neon: '0 0 18px rgba(0, 229, 255, 0.32), 0 0 36px rgba(255, 45, 149, 0.18)',
      },
    },
  },
  plugins: [],
}
