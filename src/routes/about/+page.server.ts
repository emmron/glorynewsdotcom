import type { PageServerLoad } from './$types';
import { archiveSpan, chronological, formatDate } from '$lib/server/archive';

export const load: PageServerLoad = async () => {
	const outlets = new Set(chronological.flatMap((s) => s.sources.map((src) => src.outlet)));
	return {
		count: chronological.length,
		outletCount: outlets.size,
		latest: { slug: archiveSpan.latest.slug, date: formatDate(archiveSpan.latest) }
	};
};
