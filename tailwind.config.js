/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'modal-fade-in': 'modalFadeIn 0.3s ease-out',
        'modal-fade-out': 'modalFadeOut 0.3s ease-in',
        'modal-scale-in': 'modalScaleIn 0.3s ease-out',
        'modal-scale-out': 'modalScaleOut 0.3s ease-in',
        'modal-slide-up': 'modalSlideUp 0.3s ease-out',
        'modal-slide-down': 'modalSlideDown 0.3s ease-in',
        'modal-slide-left': 'modalSlideLeft 0.3s ease-out',
        'modal-slide-right': 'modalSlideRight 0.3s ease-out',
        'backdrop-fade-in': 'backdropFadeIn 0.3s ease-out',
        'backdrop-fade-out': 'backdropFadeOut 0.3s ease-in',
        'drawer-slide-in': 'drawerSlideIn 0.3s ease-out',
        'drawer-slide-out': 'drawerSlideOut 0.3s ease-in',
        'overlay-blur-in': 'overlayBlurIn 0.3s ease-out',
        'overlay-blur-out': 'overlayBlurOut 0.3s ease-in',
      },
      keyframes: {
        modalFadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        modalFadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        modalScaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        modalScaleOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.8)' },
        },
        modalSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        modalSlideDown: {
          '0%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(100%)' },
        },
        modalSlideLeft: {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        modalSlideRight: {
          '0%': { opacity: '0', transform: 'translateX(-100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        backdropFadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        backdropFadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        drawerSlideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        drawerSlideOut: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        overlayBlurIn: {
          '0%': { opacity: '0', backdropFilter: 'blur(0px)' },
          '100%': { opacity: '1', backdropFilter: 'blur(8px)' },
        },
        overlayBlurOut: {
          '0%': { opacity: '1', backdropFilter: 'blur(8px)' },
          '100%': { opacity: '0', backdropFilter: 'blur(0px)' },
        },
      }
    },
  },
  plugins: [],
}

