export type EraId = 'origins' | 'breakout' | 'death-race' | 'legends' | 'party';

export type Category =
	| 'Releases'
	| 'Charts & Awards'
	| 'Tours & Live'
	| 'Career'
	| 'Life'
	| 'Legal'
	| 'Legacy'
	| 'Film & Media';

/** How exact a story's date is. Month- and year-precision dates use the first day of the period. */
export type DatePrecision = 'day' | 'month' | 'year';

export interface Source {
	outlet: string;
	title: string;
	url: string;
}

export interface Story {
	slug: string;
	/** ISO date, YYYY-MM-DD. */
	date: string;
	precision?: DatePrecision;
	/** Optional newspaper-style dateline, e.g. "CHICAGO". */
	dateline?: string;
	/** Headlines and body text may wrap titles in *asterisks* to italicize them. */
	headline: string;
	dek: string;
	category: Category;
	era: EraId;
	body: string[];
	facts?: { label: string; value: string }[];
	sources: Source[];
	tags?: string[];
	/** Editor's picks shown on the home page. */
	featured?: boolean;
	/** Stories about addiction or death show support resources. */
	sensitive?: boolean;
	/** Editor's note, used to flag conflicting reports. */
	note?: string;
}

export interface Era {
	id: EraId;
	name: string;
	span: string;
	blurb: string;
}

export interface Project {
	slug: string;
	title: string;
	type: 'EP' | 'Album' | 'Mixtape';
	posthumous?: boolean;
	with?: string;
	date: string;
	era: EraId;
	label: string;
	/** Billboard 200 debut position and first-week units, where tracked. */
	debut?: { position: number; units?: string };
	chartNote?: string;
	/** Song titles; add a credit after an em dash, e.g. "Wasted — feat. Lil Uzi Vert". */
	tracks: string[];
	storySlug?: string;
}

export interface Single {
	title: string;
	credit: string;
	year: number;
	hot100Peak: number;
	note?: string;
	storySlug?: string;
}
