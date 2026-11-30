import type { Project, Single } from './types';

/** Projects in release order. Chart figures are Billboard 200 debuts (Nielsen / MRC Data). */
export const projects: Project[] = [
	{
		slug: 'juicewrld-9-9-9',
		title: 'JuiceWrld 9 9 9',
		type: 'EP',
		date: '2017-06-15',
		era: 'origins',
		label: 'Self-released (SoundCloud); reissued by Grade A / Interscope, 2018',
		tracks: ['Lucid Dreams (Forget Me)', 'Hurt Me'],
		storySlug: 'juicewrld-9-9-9-ep-released'
	},
	{
		slug: 'goodbye-and-good-riddance',
		title: 'Goodbye & Good Riddance',
		type: 'Album',
		date: '2018-05-23',
		era: 'breakout',
		label: 'Grade A / Interscope',
		debut: { position: 15, units: '39,000' },
		chartNote: 'Climbed to No. 4 in 2018',
		tracks: ['All Girls Are the Same', 'Lucid Dreams', 'Lean wit Me', 'Wasted — feat. Lil Uzi Vert'],
		storySlug: 'goodbye-and-good-riddance-released'
	},
	{
		slug: 'too-soon',
		title: 'Too Soon..',
		type: 'EP',
		date: '2018-06-19',
		era: 'breakout',
		label: 'Grade A / Interscope',
		tracks: ['Legends', 'Rich and Blind'],
		storySlug: 'too-soon-ep-xxxtentacion-lil-peep-tribute'
	},
	{
		slug: 'wrld-on-drugs',
		title: 'WRLD on Drugs',
		type: 'Mixtape',
		with: 'Future',
		date: '2018-10-19',
		era: 'breakout',
		label: 'Epic / Freebandz / Grade A / Interscope',
		debut: { position: 2, units: '98,000' },
		tracks: ['Fine China'],
		storySlug: 'wrld-on-drugs-future-no-2'
	},
	{
		slug: 'death-race-for-love',
		title: 'Death Race for Love',
		type: 'Album',
		date: '2019-03-08',
		era: 'death-race',
		label: 'Grade A / Interscope',
		debut: { position: 1, units: '165,000' },
		chartNote: 'Two weeks at No. 1',
		tracks: ['Robbery', 'Hear Me Calling', 'Empty', 'Fast'],
		storySlug: 'death-race-for-love-debuts-no-1'
	},
	{
		slug: 'legends-never-die',
		title: 'Legends Never Die',
		type: 'Album',
		posthumous: true,
		date: '2020-07-10',
		era: 'legends',
		label: 'Grade A / Interscope',
		debut: { position: 1, units: '497,000' },
		chartNote: 'Two weeks at No. 1; five Hot 100 top 10s in one week',
		tracks: ['Righteous', 'Come & Go — with Marshmello', 'Wishing Well', 'Conversations', 'Life’s a Mess — feat. Halsey'],
		storySlug: 'legends-never-die-debuts-no-1-record-week'
	},
	{
		slug: 'fighting-demons',
		title: 'Fighting Demons',
		type: 'Album',
		posthumous: true,
		date: '2021-12-10',
		era: 'legends',
		label: 'Grade A / Interscope',
		debut: { position: 2, units: '119,000' },
		chartNote: 'No. 1 on Top R&B/Hip-Hop Albums',
		tracks: ['Already Dead'],
		storySlug: 'fighting-demons-debuts-no-2'
	},
	{
		slug: 'the-party-never-ends',
		title: 'The Party Never Ends',
		type: 'Album',
		posthumous: true,
		date: '2024-11-29',
		era: 'party',
		label: 'Grade A / Interscope',
		debut: { position: 4, units: '86,000' },
		tracks: ['Lace It — with Eminem & benny blanco'],
		storySlug: 'the-party-never-ends-debuts-no-4'
	}
];

/** Biggest Billboard Hot 100 hits, by peak position. */
export const singles: Single[] = [
	{
		title: 'Lucid Dreams',
		credit: 'Juice WRLD',
		year: 2018,
		hot100Peak: 2,
		note: 'RIAA Diamond',
		storySlug: 'lucid-dreams-peaks-no-2-hot-100'
	},
	{
		title: 'Come & Go',
		credit: 'Juice WRLD & Marshmello',
		year: 2020,
		hot100Peak: 2,
		storySlug: 'come-and-go-marshmello'
	},
	{
		title: 'Godzilla',
		credit: 'Eminem feat. Juice WRLD',
		year: 2020,
		hot100Peak: 3,
		note: 'UK No. 1',
		storySlug: 'eminem-godzilla-debuts-no-3'
	},
	{ title: 'Wishing Well', credit: 'Juice WRLD', year: 2020, hot100Peak: 5, storySlug: 'legends-never-die-debuts-no-1-record-week' },
	{ title: 'Conversations', credit: 'Juice WRLD', year: 2020, hot100Peak: 7, storySlug: 'legends-never-die-debuts-no-1-record-week' },
	{
		title: 'Life’s a Mess',
		credit: 'Juice WRLD feat. Halsey',
		year: 2020,
		hot100Peak: 9,
		storySlug: 'legends-never-die-debuts-no-1-record-week'
	},
	{
		title: 'Bandit',
		credit: 'Juice WRLD & YoungBoy Never Broke Again',
		year: 2019,
		hot100Peak: 10,
		note: 'Last single released in his lifetime',
		storySlug: 'bandit-youngboy-top-10'
	},
	{
		title: 'Hate the Other Side',
		credit: 'Juice WRLD feat. Marshmello, Polo G & The Kid Laroi',
		year: 2020,
		hot100Peak: 10,
		storySlug: 'legends-never-die-debuts-no-1-record-week'
	},
	{
		title: 'Legends',
		credit: 'Juice WRLD',
		year: 2018,
		hot100Peak: 29,
		note: 'Peaked after his death',
		storySlug: 'too-soon-ep-xxxtentacion-lil-peep-tribute'
	}
];

/** Billboard 200 No. 1 albums and Diamond singles, for the headline stats. */
export const numberOneAlbums = projects.filter((p) => p.debut?.position === 1).length;
export const diamondSingles = singles.filter((s) => s.note?.includes('Diamond')).length;
