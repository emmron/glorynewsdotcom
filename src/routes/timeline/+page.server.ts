import type { PageServerLoad } from './$types';
import { chronological, summarize, yearOf } from '$lib/server/archive';
import { eras } from '$lib/data/eras';

export const load: PageServerLoad = async () => ({
	eras: eras.map((era) => {
		const stories = chronological.filter((s) => s.era === era.id).map(summarize);
		const years: { year: number; stories: typeof stories }[] = [];
		for (const story of stories) {
			const year = yearOf(story);
			const last = years[years.length - 1];
			if (last?.year === year) last.stories.push(story);
			else years.push({ year, stories: [story] });
		}
		return { ...era, years };
	})
});
