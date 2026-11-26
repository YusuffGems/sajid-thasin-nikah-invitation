/* Tailwind CDN theme config (must load after the Tailwind CDN script) */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        sage: { DEFAULT: '#7D8468', dark: '#5E654B', light: '#9BA286' },
        cream: { DEFAULT: '#F5E9D6', light: '#FBF5EB', dark: '#EAD8BE' },
        gold: { DEFAULT: '#C8A878', deep: '#9A7844', bright: '#DFC394' },
        forest: { DEFAULT: '#3A4A2E', deep: '#26331D' },
        blush: { DEFAULT: '#E6B8B8', soft: '#F3D6D6' },
      },
      fontFamily: {
        tamilSerif: ['"Noto Serif Tamil"', 'serif'],
        tamilSans: ['"Noto Sans Tamil"', 'sans-serif'],
        arabic: ['"Amiri"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
      },
    },
  },
};
