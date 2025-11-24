/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{js,jsx}'],
	theme: {
		extend: {
			colors: {
				primary: 'rgb(var(--color-primary) / <alpha-value>)',
				accent: 'rgb(var(--color-accent) / <alpha-value>)',
				background: 'rgb(var(--color-bg-main) / <alpha-value>)',
				surface: 'rgb(var(--color-bg-surface) / <alpha-value>)',
				'text-main': 'rgb(var(--color-text-main) / <alpha-value>)',
				'text-surface': 'rgb(var(--color-text-surface) / <alpha-value>)',
				'text-on-primary': 'rgb(var(--color-text-on-primary) / <alpha-value>)',
				// Keep existing for compatibility if needed, or remove if fully replacing
				dark: {
					DEFAULT: '#000000',
					lighter: '#1C1C1E',
					card: '#1C1C1E',
				},
				blue: {
					DEFAULT: '#0A84FF',
					glow: '#0A84FF',
				}
			},
			fontFamily: {
				sans: ['Inter', 'sans-serif'],
			},
		},
	},
	plugins: [],
};
