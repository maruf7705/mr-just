/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#6366F1',   // Purple/Blue
                secondary: '#8B5CF6', // Lighter purple
                background: '#0F172A', // Dark navy
                surface: '#1E293B',    // Cards/Sections
                text: '#F1F5F9',       // Light gray
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            container: {
                center: true,
                padding: '1rem',
                screens: {
                    sm: '640px',
                    md: '768px',
                    lg: '1024px',
                    xl: '1200px',
                },
            },
        },
    },
    plugins: [],
}
