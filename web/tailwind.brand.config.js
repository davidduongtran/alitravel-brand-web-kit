/**
 * AliTravel — Tailwind CSS Theme Extension
 * Merge into tailwind.config.js -> theme.extend
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        ali: {
          indigo: '#1E467F',
          'indigo-deep': '#15325B',
          'indigo-brand': '#234E8C',
          'indigo-soft': '#EBF1F9',
          coral: '#F5623D',
          'coral-hover': '#E04F2B',
          'coral-soft': '#FFF0EC',
          cream: '#FBF4E9',
          'cream-deep': '#F3E6D3',
          teal: '#2FB6C3',
          'teal-soft': '#E8F8FA',
          ink: '#1A1F2B',
          muted: '#5A657A',
        },
      },
      fontFamily: {
        brand: ['Fredoka', 'ui-rounded', 'SF Pro Rounded', 'sans-serif'],
        heading: ['Nunito', 'Plus Jakarta Sans', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'ali-card': '20px',
        'ali-pill': '9999px',
      },
      boxShadow: {
        'ali-card': '0 6px 24px rgba(21, 50, 91, 0.06)',
        'ali-float': '0 14px 40px rgba(21, 50, 91, 0.12)',
        'ali-cta': '0 8px 20px rgba(245, 98, 61, 0.28)',
      },
    },
  },
};
