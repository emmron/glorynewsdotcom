# The 999 Archive

An unofficial, sourced news archive covering the life and legacy of Juice WRLD (Jarad Anthony Higgins, 1998–2019) — from his first SoundCloud uploads to the posthumous releases and tributes that followed.

Built with SvelteKit, TypeScript and Tailwind CSS, deployed on Vercel. There is no database and no environment configuration: the archive is a typed data file rendered on the server.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Front page: “this week in Juice WRLD history”, latest stories, eras, essential reading |
| `/news` | The full archive — search, and filter by era, topic and year (works without JavaScript) |
| `/news/[slug]` | A story, with key facts, sources, editor’s notes and related stories |
| `/timeline` | Every story in chronological order, grouped by era |
| `/discography` | Projects with Billboard 200 debuts, plus his biggest Hot 100 hits |
| `/about` | Editorial standards and disclaimer |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt` | Feeds for readers and crawlers |

## Adding or correcting a story

Stories live in [`src/lib/data/stories.ts`](src/lib/data/stories.ts). Add an object anywhere in the list — the site sorts by date.

```ts
{
	slug: 'unique-url-slug',
	date: '2026-03-06',           // use the 1st of the month/year with precision: 'month' | 'year'
	headline: 'Wrap *album titles* in asterisks to italicize them',
	dek: 'One-sentence summary.',
	category: 'Releases',          // see Category in src/lib/data/types.ts
	era: 'party',                  // origins | breakout | death-race | legends | party
	body: ['Paragraph one.', 'Paragraph two.'],
	sources: [{ outlet: 'Billboard', title: 'Article title', url: 'https://…' }],
	sensitive: true,               // optional: shows support resources (death, addiction)
	note: 'Optional editor’s note when reports conflict.'
}
```

Editorial rules: write original summaries (don’t paste articles), link every claim to its reporting, and flag conflicting reports in `note` rather than choosing silently. Album/project data is in [`src/lib/data/discography.ts`](src/lib/data/discography.ts).

Story data is server-only (`src/lib/server/archive.ts`), so it is never shipped in the client bundle; client components use the formatters in `src/lib/format.ts`.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # type-check
npm run build && npm run preview
```
