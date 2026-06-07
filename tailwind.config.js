export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        brand: {
          50: '#eef5ff',
          500: '#2d6ff3',
          600: '#2557d6',
        },
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at top center, rgba(45, 111, 243, 0.12), transparent 34%)',
      },
    },
  },
  plugins: [],
};
