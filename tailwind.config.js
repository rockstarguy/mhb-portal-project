/**
 * Clinical Ledger design tokens.
 * Ink navy for structural surfaces (sidebar, header, dark panels),
 * ivory for content surfaces, emerald as the primary action color,
 * amber for warnings/low-stock, rose for destructive/error states.
 */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#F1F3F8',
          100: '#E4E8F1',
          200: '#C7D0E1',
          300: '#9DAAC6',
          400: '#6B7BA0',
          500: '#4A5A80',
          600: '#374766',
          700: '#1E293B',
          800: '#16213A',
          900: '#0F172A',
          950: '#0B1220'
        },
        ivory: {
          50: '#FDFCFA',
          100: '#FAF7F2',
          200: '#F3EDE1',
          300: '#E9DFCC'
        }
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.06)',
        panel: '0 8px 32px rgba(11, 18, 32, 0.24)'
      },
      borderRadius: {
        card: '10px'
      }
    }
  },
  plugins: []
};
