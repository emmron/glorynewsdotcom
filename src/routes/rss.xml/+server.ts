import type { RequestHandler } from './$types';
import { chronological, plain } from '$lib/server/archive';
import { site } from '$lib/site';

const xml = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: RequestHandler = async ({ url }) => {
	const origin = url.origin;
	const items = [...chronological].reverse().slice(0, 40);

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
	<title>${xml(site.name)}</title>
	<link>${origin}/</link>
	<description>${xml(site.description)}</description>
	<language>en-us</language>
	<atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml" />
${items
	.map(
		(story) => `	<item>
		<title>${xml(plain(story.headline))}</title>
		<link>${origin}/news/${story.slug}</link>
		<guid isPermaLink="true">${origin}/news/${story.slug}</guid>
		<pubDate>${new Date(`${story.date}T12:00:00Z`).toUTCString()}</pubDate>
		<category>${xml(story.category)}</category>
		<description>${xml(plain(story.dek))}</description>
	</item>`
	)
	.join('\n')}
</channel>
</rss>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
