/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', '"Iowan Old Style"', 'Georgia', 'serif'],
        ui: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        script: ['"Caveat"', '"Brush Script MT"', 'cursive'],
      },
      colors: {
        paper: '#FAF6F0',
        'paper-2': '#F2EBDF',
        'paper-3': '#E8DFCD',
        ink: '#2B2A26',
        'ink-2': '#4A463E',
        'ink-3': '#7A7468',
        line: '#D9CFB9',
        'line-soft': '#E8DFCD',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '12px',
        lg: '20px',
        pill: '999px',
      },
      maxWidth: { container: '1280px' },
    },
  },
  plugins: [],
};

