/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#F7F6F3",
                foreground: "#111111",
                accent: {
                    DEFAULT: "#8B0000",
                    foreground: "#FFFFFF",
                },
                success: {
                    DEFAULT: "#4A6741",
                    foreground: "#FFFFFF",
                },
                warning: {
                    DEFAULT: "#C4A45A",
                    foreground: "#111111",
                },
                primary: "hsl(245, 58%, 51%)", // User mentioned indigo/purple, but DS says deep red. I'll include both but use accent for DS components.
            },
            fontFamily: {
                serif: ["'Playfair Display'", "serif"],
                sans: ["'Inter'", "sans-serif"],
            },
            spacing: {
                '8': '8px',
                '16': '16px',
                '24': '24px',
                '40': '40px',
                '64': '64px',
            },
            transitionDuration: {
                'premium': '150ms',
            },
            transitionTimingFunction: {
                'premium': 'ease-in-out',
            },
        },
    },
    plugins: [],
}
