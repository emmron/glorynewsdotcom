import type { PageServerLoad } from './$types';
import { categories, chronological, filterStories, parseFilters, slugify, summarize, yearOf, years } from '$lib/server/archive';

export const load: PageServerLoad = async ({ url }) => {
	const filters = parseFilters(url.searchParams);
	const results = filterStories(filters);

	// Group into years, preserving the chosen order.
	const groups: { year: number; stories: ReturnType<typeof summarize>[] }[] = [];
	for (const story of results) {
		const year = yearOf(story);
		const last = groups[groups.length - 1];
		if (last?.year === year) last.stories.push(summarize(story));
		else groups.push({ year, stories: [summarize(story)] });
	}

	return {
		filters: {
			q: filters.q ?? '',
			year: filters.year ?? null,
			category: filters.category ? slugify(filters.category) : null,
			era: filters.era ?? null,
			order: filters.order ?? 'newest'
		},
		total: chronological.length,
		count: results.length,
		groups,
		years,
		categories: categories.map((name) => ({
			name,
			slug: slugify(name),
			count: chronological.filter((s) => s.category === name).length
		}))
	};
};
