import type { Story } from '$lib/data/types';

/** Pure formatting helpers, safe to import from client components (no story data). */

export type StorySummary = Pick<Story, 'slug' | 'date' | 'precision' | 'headline' | 'dek' | 'category' | 'era'>;

export function slugify(value: string): string {
	return value
		.toLowerCase()
		.replace(/&/g, 'and')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

const monthNames = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

/** "December 8, 2019", "March 2018" or "2015", depending on precision. */
export function formatDate(story: Pick<Story, 'date' | 'precision'>, style: 'long' | 'short' = 'long'): string {
	const [y, m, d] = story.date.split('-').map(Number);
	const month = style === 'short' ? monthNames[m - 1].slice(0, 3) : monthNames[m - 1];
	switch (story.precision ?? 'day') {
		case 'year':
			return String(y);
		case 'month':
			return `${month} ${y}`;
		default:
			return `${month} ${d}, ${y}`;
	}
}

/** Short day label used in year-grouped lists: "Dec 8", "Mar", or "—". */
export function formatDayLabel(story: Pick<Story, 'date' | 'precision'>): string {
	const [, m, d] = story.date.split('-').map(Number);
	const month = monthNames[m - 1].slice(0, 3);
	switch (story.precision ?? 'day') {
		case 'year':
			return 'Year';
		case 'month':
			return month;
		default:
			return `${month} ${d}`;
	}
}

const escapeHtml = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escapes text and turns *asterisk* spans into <em>. Safe for {@html}. */
export function inline(text: string): string {
	return escapeHtml(text).replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/** Strips inline markup for meta tags and feeds. */
export function plain(text: string): string {
	return text.replace(/\*([^*]+)\*/g, '$1');
}
