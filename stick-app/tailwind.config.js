/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        'primary-container': '#2563eb',
        tertiary: '#0284c7',
        secondary: '#4338ca',
        surface: '#ffffff',
        'surface-dim': '#e2e8f0',
        'surface-container-low': '#f8f9ff',
        'surface-container-high': '#f1f5f9',
        'on-surface': '#0f172a',
        canvas: '#f8f9ff',
      },
      fontFamily: {
        'display-hero': ['Oswald', 'sans-serif'],
        'headline-lg': ['Oswald', 'sans-serif'],
        'headline-md': ['Oswald', 'sans-serif'],
        'headline-sm': ['Oswald', 'sans-serif'],
        'body-lg': ['"DM Sans"', 'sans-serif'],
        'body-md': ['"DM Sans"', 'sans-serif'],
        'body-sm': ['"DM Sans"', 'sans-serif'],
        'label-code': ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
