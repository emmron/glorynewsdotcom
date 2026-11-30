import type { RequestHandler } from './$types';
import { archiveSpan, chronological } from '$lib/server/archive';

export const GET: RequestHandler = async ({ url }) => {
	const origin = url.origin;
	const latest = archiveSpan.latest.date;

	const pages = [
		{ path: '/', lastmod: latest, priority: '1.0' },
		{ path: '/news', lastmod: latest, priority: '0.9' },
		{ path: '/timeline', lastmod: latest, priority: '0.8' },
		{ path: '/discography', lastmod: latest, priority: '0.7' },
		{ path: '/about', lastmod: latest, priority: '0.4' },
		...chronological.map((story) => ({ path: `/news/${story.slug}`, lastmod: story.date, priority: '0.6' }))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.map((p) => `	<url><loc>${origin}${p.path}</loc><lastmod>${p.lastmod}</lastmod><priority>${p.priority}</priority></url>`)
	.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
