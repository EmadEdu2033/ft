/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // FutureTeach Brand Colors
                'primary': {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    300: '#6ee7b7',
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                    950: '#022c22',
                },
                'navy': {
                    50: '#e6eaf0',
                    100: '#c2c9d6',
                    200: '#9ba6ba',
                    300: '#73829e',
                    400: '#556789',
                    500: '#374c74',
                    600: '#2f4369',
                    700: '#24385a',
                    800: '#1a2c4b',
                    900: '#0b2545',
                    950: '#051225',
                },
                'malachite': '#16a34a',
                'turquoise': '#14b8a6',
                'light-green': '#a7f3d0',
            },
            fontFamily: {
                'sans': ['Inter', 'system-ui', 'sans-serif'],
                'arabic': ['Cairo', 'system-ui', 'sans-serif'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                'shimmer': 'shimmer 3s ease-in-out infinite',
                'lens-refract': 'lensRefract 4s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                glow: {
                    '0%': { boxShadow: '0 0 20px rgba(20, 184, 166, 0.3)' },
                    '100%': { boxShadow: '0 0 40px rgba(20, 184, 166, 0.6)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                lensRefract: {
                    '0%, 100%': {
                        transform: 'scale(1) rotate(0deg)',
                        filter: 'hue-rotate(0deg)',
                    },
                    '25%': {
                        transform: 'scale(1.02) rotate(1deg)',
                        filter: 'hue-rotate(5deg)',
                    },
                    '50%': {
                        transform: 'scale(1) rotate(0deg)',
                        filter: 'hue-rotate(0deg)',
                    },
                    '75%': {
                        transform: 'scale(1.02) rotate(-1deg)',
                        filter: 'hue-rotate(-5deg)',
                    },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
}
