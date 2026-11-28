import { stories as rawStories } from '$lib/data/stories';
import { eras, eraById } from '$lib/data/eras';
import type { Category, EraId, Story } from '$lib/data/types';
import { slugify, type StorySummary } from '$lib/format';

export { formatDate, inline, plain, slugify, type StorySummary } from '$lib/format';

const byDateAsc = (a: Story, b: Story) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug);

/** All stories, oldest first. */
export const chronological: Story[] = [...rawStories].sort(byDateAsc);

const bySlug = new Map(chronological.map((story) => [story.slug, story]));

export const categories: Category[] = [
	'Releases',
	'Charts & Awards',
	'Tours & Live',
	'Career',
	'Life',
	'Legal',
	'Legacy',
	'Film & Media'
];

export const years: number[] = [...new Set(chronological.map((s) => yearOf(s)))].sort((a, b) => b - a);

export function yearOf(story: Pick<Story, 'date'>): number {
	return Number(story.date.slice(0, 4));
}

export function getStory(slug: string): Story | undefined {
	return bySlug.get(slug);
}

export function summarize(story: Story): StorySummary {
	const { slug, date, precision, headline, dek, category, era } = story;
	return { slug, date, precision, headline, dek, category, era };
}

export function neighbors(slug: string): { older?: StorySummary; newer?: StorySummary } {
	const index = chronological.findIndex((s) => s.slug === slug);
	const older = chronological[index - 1];
	const newer = chronological[index + 1];
	return { older: older && summarize(older), newer: newer && summarize(newer) };
}

export function related(story: Story, limit = 3): StorySummary[] {
	const tags = new Set(story.tags ?? []);
	return chronological
		.filter((s) => s.slug !== story.slug)
		.map((s) => {
			const sharedTags = (s.tags ?? []).filter((t) => tags.has(t)).length;
			const score = sharedTags * 3 + (s.era === story.era ? 2 : 0) + (s.category === story.category ? 1 : 0);
			const distance = Math.abs(Date.parse(s.date) - Date.parse(story.date));
			return { s, score, distance };
		})
		.filter((x) => x.score > 0)
		.sort((a, b) => b.score - a.score || a.distance - b.distance)
		.slice(0, limit)
		.map((x) => summarize(x.s));
}

export interface ArchiveFilters {
	q?: string;
	year?: number;
	category?: Category;
	era?: EraId;
	order?: 'newest' | 'oldest';
}

export function parseFilters(params: URLSearchParams): ArchiveFilters {
	const q = params.get('q')?.trim() || undefined;
	const yearParam = Number(params.get('year'));
	const year = years.includes(yearParam) ? yearParam : undefined;
	const categoryParam = params.get('category');
	const category = categories.find((c) => slugify(c) === categoryParam);
	const eraParam = params.get('era');
	const era = eraById.has(eraParam as EraId) ? (eraParam as EraId) : undefined;
	const order = params.get('order') === 'oldest' ? 'oldest' : 'newest';
	return { q, year, category, era, order };
}

export function filterStories(filters: ArchiveFilters): Story[] {
	const terms = (filters.q ?? '').toLowerCase().split(/\s+/).filter(Boolean);
	const result = chronological.filter((story) => {
		if (filters.year && yearOf(story) !== filters.year) return false;
		if (filters.category && story.category !== filters.category) return false;
		if (filters.era && story.era !== filters.era) return false;
		if (terms.length) {
			const haystack = searchText(story);
			return terms.every((term) => haystack.includes(term));
		}
		return true;
	});
	return filters.order === 'oldest' ? result : result.reverse();
}

const searchCache = new Map<string, string>();
function searchText(story: Story): string {
	let text = searchCache.get(story.slug);
	if (!text) {
		text = [story.headline, story.dek, story.category, eraById.get(story.era)?.name, ...story.body, ...(story.tags ?? []), story.date]
			.join(' ')
			.replace(/\*/g, '')
			.toLowerCase();
		searchCache.set(story.slug, text);
	}
	return text;
}

/**
 * Stories whose anniversary falls within `windowDays` of `today` (any year), closest first.
 * Only day-precise stories count.
 */
export function thisWeekInHistory(today: Date, windowDays = 7): (StorySummary & { offset: number; yearsAgo: number })[] {
	const todayUTC = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
	const day = 86_400_000;
	return chronological
		.filter((s) => (s.precision ?? 'day') === 'day')
		.map((s) => {
			const [, m, d] = s.date.split('-').map(Number);
			// Compare against this year's, last year's and next year's anniversary to handle year boundaries.
			const candidates = [-1, 0, 1].map((dy) => (Date.UTC(today.getUTCFullYear() + dy, m - 1, d) - todayUTC) / day);
			const offset = candidates.reduce((best, c) => (Math.abs(c) < Math.abs(best) ? c : best));
			const anniversaryYear = new Date(todayUTC + offset * day).getUTCFullYear();
			return { ...summarize(s), offset, yearsAgo: anniversaryYear - yearOf(s) };
		})
		.filter((s) => Math.abs(s.offset) <= windowDays && s.yearsAgo > 0)
		.sort((a, b) => Math.abs(a.offset) - Math.abs(b.offset) || a.offset - b.offset);
}

/** The next day-precise anniversary after `today`, for when nothing falls this week. */
export function nextAnniversary(today: Date): (StorySummary & { offset: number; yearsAgo: number }) | undefined {
	return thisWeekInHistory(today, 366)
		.filter((s) => s.offset > 0)
		.sort((a, b) => a.offset - b.offset)[0];
}

export function readingMinutes(story: Story): number {
	const words = [story.dek, ...story.body].join(' ').split(/\s+/).length;
	return Math.max(1, Math.round(words / 220));
}

export function eraCounts(): { id: EraId; count: number }[] {
	return eras.map((era) => ({ id: era.id, count: chronological.filter((s) => s.era === era.id).length }));
}

export const archiveSpan = {
	first: yearOf(chronological[0]),
	last: yearOf(chronological[chronological.length - 1]),
	latest: chronological[chronological.length - 1]
};
