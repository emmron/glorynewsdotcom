/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				bg: token('bg'),
				surface: token('surface'),
				raised: token('raised'),
				ink: token('ink'),
				muted: token('muted'),
				faint: token('faint'),
				line: token('line'),
				accent: token('accent'),
				'accent-ink': token('accent-ink')
			},
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
				display: ['Fraunces', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif']
			},
			maxWidth: {
				prose: '42rem'
			}
		}
	},
	plugins: []
};
