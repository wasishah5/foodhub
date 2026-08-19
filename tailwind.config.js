/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#241C15',
        cream: '#FFF8F0',
        ember: {
          DEFAULT: '#E8542A',
          dark: '#C43F1C',
          light: '#FBE4DA',
        },
        mustard: {
          DEFAULT: '#F2A93C',
          light: '#FCEACB',
        },
        sage: {
          DEFAULT: '#6B8F71',
          light: '#E4EDE3',
        },
        line: '#E7DFD3',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
