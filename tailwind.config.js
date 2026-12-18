/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        surface: '#F7F5FB',
        'surface-subtle': '#F1ECF9',
        ink: '#171123',
        'ink-secondary': '#4C435E',
        'ink-muted': '#6E6482',
        border: '#E5DFEE',
        'border-strong': '#CFC5DF',
        brand: {
          DEFAULT: '#5B21B6',
          hover: '#4C1D95',
          deep: '#2E1065',
          soft: '#F3EEFC',
        },
        care: {
          DEFAULT: '#2F7CF6',
          deep: '#1D5FD1',
          soft: '#ECF4FF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        control: '10px',
        panel: '16px',
        device: '24px',
      },
      maxWidth: {
        container: '1160px',
      },
    },
  },
  plugins: [],
};
