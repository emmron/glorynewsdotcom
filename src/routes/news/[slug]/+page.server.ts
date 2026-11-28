import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getStory, neighbors, readingMinutes, related, yearOf } from '$lib/server/archive';

export const load: PageServerLoad = async ({ params }) => {
	const story = getStory(params.slug);
	if (!story) throw error(404, 'This story isn’t in the archive.');

	return {
		story,
		year: yearOf(story),
		minutes: readingMinutes(story),
		...neighbors(story.slug),
		related: related(story)
	};
};
