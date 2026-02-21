/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        'brand-navy': '#1a2332',        // Dark navy for content areas
        'brand-charcoal': '#2d3748',    // Charcoal for secondary text
        'brand-green': '#065f46',       // Deep green accent for CTAs and highlights
        'brand-green-light': '#10b981', // Lighter green for hover states
        'brand-off-white': '#fafaf9',   // Off-white for hero/header backgrounds
        'brand-white': '#ffffff',       // Pure white
        'brand-white-pure': '#ffffff',  // Pure white alias
        'brand-text-primary': '#111827', // Primary text color
        'brand-text-secondary': '#6b7280', // Secondary text color
      },
      fontFamily: {
        'serif': ['Merriweather', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#374151',
            lineHeight: '1.75',
            fontSize: '17px',
            p: {
              marginTop: '0',
              marginBottom: '20px',
            },
            'p:last-child': {
              marginBottom: '0',
            },
            h1: {
              color: '#2d3748',
              fontFamily: 'Merriweather, Georgia, serif',
              fontWeight: '700',
              fontSize: '42px',
              lineHeight: '1.2',
              marginTop: '0',
              marginBottom: '1.5rem',
            },
            h2: {
              color: '#2d3748',
              fontFamily: 'Merriweather, Georgia, serif',
              fontWeight: '600',
              fontSize: '22px',
              marginTop: '40px',
              marginBottom: '12px',
              lineHeight: '1.4',
            },
            h3: {
              color: '#065f46',
              fontFamily: 'Merriweather, Georgia, serif',
              fontWeight: '600',
              fontSize: '17px',
              marginTop: '28px',
              marginBottom: '8px',
              lineHeight: '1.5',
            },
            strong: {
              color: '#065f46',
              fontWeight: '600',
            },
            a: {
              color: '#065f46',
              textDecoration: 'none',
              fontWeight: '500',
              '&:hover': {
                textDecoration: 'underline',
              },
            },
            code: {
              color: '#1a2332',
              backgroundColor: '#fafaf9',
              padding: '0.125rem 0.25rem',
              borderRadius: '0.25rem',
              fontSize: '0.875em',
              fontWeight: '500',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            pre: {
              backgroundColor: '#1a2332',
              color: '#f3f4f6',
              padding: '1rem',
              borderRadius: '0.5rem',
              overflow: 'auto',
            },
            blockquote: {
              borderLeftColor: '#065f46',
              borderLeftWidth: '3px',
              paddingLeft: '1rem',
              fontStyle: 'italic',
              color: '#6b7280',
            },
            ul: {
              marginTop: '1rem',
              marginBottom: '1rem',
            },
            ol: {
              marginTop: '1rem',
              marginBottom: '1rem',
            },
            li: {
              marginTop: '0.5rem',
              marginBottom: '0.5rem',
            },
          },
        },
        lg: {
          css: {
            fontSize: '17px',
            lineHeight: '1.75',
            p: {
              marginTop: '0',
              marginBottom: '20px',
            },
            h1: {
              fontSize: '42px',
              lineHeight: '1.2',
              marginBottom: '1.5rem',
            },
            h2: {
              fontSize: '22px',
              marginTop: '40px',
              marginBottom: '12px',
            },
            h3: {
              fontSize: '17px',
              marginTop: '28px',
              marginBottom: '8px',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
