/** @type {import('tailwindcss').Config} */
module.exports = {
    // IMPORTANTE: Agrega esta lï¿½nea para que detecte tus archivos JSX
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#00c0d1",
                "accent-violet": "#A75FF0",
                "background-light": "#f9fafb",
                "background-dark": "#0f172a",
                "card-dark": "#1e293b",
            },
            fontFamily: {
                "display": ["Epilogue", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}