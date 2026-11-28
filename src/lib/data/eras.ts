import type { Era, EraId } from './types';

export const eras: Era[] = [
	{
		id: 'origins',
		name: 'The SoundCloud Years',
		span: '1998–2017',
		blurb:
			'A childhood in Chicago’s South Suburbs, rock music discovered through video games, and the first uploads as JuicetheKidd.'
	},
	{
		id: 'breakout',
		name: 'Goodbye & Good Riddance',
		span: '2018',
		blurb:
			'A Lyrical Lemonade video, a major-label bidding war and “Lucid Dreams” — the year emo rap found its biggest voice.'
	},
	{
		id: 'death-race',
		name: 'Death Race for Love',
		span: '2019',
		blurb:
			'A No. 1 album, arena tours and a Billboard Music Award, then a sudden loss at 21 that stunned the music world.'
	},
	{
		id: 'legends',
		name: 'Legends Never Die',
		span: '2020–2021',
		blurb:
			'Record-breaking posthumous albums, a foundation in his name, the first Juice WRLD Day and an HBO documentary.'
	},
	{
		id: 'party',
		name: 'The Party Never Ends',
		span: '2022–present',
		blurb:
			'A Diamond certification, a “final” album, a Fortnite tribute — and the leaks and vault questions that followed.'
	}
];

export const eraById = new Map<EraId, Era>(eras.map((era) => [era.id, era]));
