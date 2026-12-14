if (typeof tailwind !== "undefined") tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 50: '#F0F4F9', 100: '#D9E4F0', 600: '#254777', 700: '#1B365D', 800: '#132846', 900: '#0B1A30' },
        gold: { 500: '#C59B27', 600: '#A6801B' }
      }
    }
  }
};
