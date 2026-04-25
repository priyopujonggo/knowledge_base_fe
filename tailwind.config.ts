/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#4cd7f6',
        secondary: '#c3c0ff',
        'primary-container': '#06b6d4',
        'on-primary': '#003640',
        'surface': '#131314',
        'surface-container': '#201f20',
        'surface-container-low': '#1c1b1c',
        'surface-container-high': '#2a2a2b',
        'on-surface': '#e5e2e3',
        'on-surface-variant': '#bcc9cd',
        'outline-variant': '#3d494c',
        'background': '#131314',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
