/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        evergreen: '#175D50',
        'evergreen-dark': '#11473D',
        'warm-sand': '#E8D8BF',
        'sunset-coral': '#E57D5E',
        'sunset-coral-dark': '#CF6749',
        'soft-gold': '#F0C66C',
        'warm-white': '#FCFAF6',
        'natural-cream': '#F2EBE0',
        'pale-sage': '#E3EEE6',
        'forest-charcoal': '#20352F',
        'deep-ink': '#253630',
        'muted-stone': '#737B73',
        'linen-grey': '#DDDCD1',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        heading: ['Sora', 'system-ui', 'sans-serif'],
        editorial: ['Lora', 'Georgia', 'serif'],
      },
      maxWidth: {
        container: '1360px',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(32, 53, 47, 0.08)',
        card: '0 4px 20px -4px rgba(32, 53, 47, 0.06)',
        elevated: '0 20px 44px -12px rgba(32, 53, 47, 0.12)',
      },
    },
  },
  plugins: [],
};
