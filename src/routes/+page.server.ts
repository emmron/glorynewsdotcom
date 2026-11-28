import type { PageServerLoad } from './$types';
import {
	archiveSpan,
	chronological,
	eraCounts,
	nextAnniversary,
	summarize,
	thisWeekInHistory
} from '$lib/server/archive';
import { numberOneAlbums, diamondSingles } from '$lib/data/discography';

export const load: PageServerLoad = async () => {
	const today = new Date();
	const thisWeek = thisWeekInHistory(today).slice(0, 4);

	return {
		stats: {
			stories: chronological.length,
			first: archiveSpan.first,
			last: archiveSpan.last,
			numberOneAlbums,
			diamondSingles
		},
		thisWeek,
		upcoming: thisWeek.length ? undefined : nextAnniversary(today),
		latest: chronological.slice(-3).reverse().map(summarize),
		essentials: chronological.filter((s) => s.featured).map(summarize),
		eraCounts: eraCounts()
	};
};
