import type { Story } from './types';

/**
 * The archive. Each story summarizes contemporaneous reporting and links to its sources.
 * Add new stories anywhere in this list — the site sorts by date.
 *
 * Style notes:
 * - Wrap album, film and game titles in *asterisks* to italicize them; song titles use quotes.
 * - Report only what sources support. Where reports conflict, say so in `note`.
 * - Mark stories about death or addiction `sensitive: true` so support resources are shown.
 */
export const stories: Story[] = [
	// ───────────────────────────── The SoundCloud Years ─────────────────────────────
	{
		slug: 'jarad-anthony-higgins-born-in-chicago',
		date: '1998-12-02',
		dateline: 'CHICAGO',
		headline: 'Jarad Anthony Higgins is born in Chicago',
		dek: 'The future Juice WRLD grows up in the city’s South Suburbs, first in Calumet Park and later in Homewood.',
		category: 'Life',
		era: 'origins',
		body: [
			'Jarad Anthony Higgins was born in Chicago on December 2, 1998. He spent his early childhood in Calumet Park before his family settled in Homewood, a suburb south of the city.',
			'He was raised largely by his mother, Carmela Wallace. A devout Christian, she kept secular hip-hop out of the house, so much of his early exposure to rock, pop-punk and emo came through video games such as *Guitar Hero* and *Tony Hawk’s Pro Skater* — influences he talked about often in interviews.',
			'Music came early. He started on piano as a small child and went on to try guitar and drums. Those threads — melodic rock, emo and Chicago rap — would later fuse into the sound that made him one of the defining voices of his generation.'
		],
		facts: [
			{ label: 'Born', value: 'December 2, 1998' },
			{ label: 'Birthplace', value: 'Chicago, Illinois' },
			{ label: 'Raised', value: 'Calumet Park and Homewood, Ill.' }
		],
		sources: [
			{ outlet: 'Britannica', title: 'Juice WRLD', url: 'https://www.britannica.com/biography/Juice-WRLD' },
			{ outlet: 'Wikipedia', title: 'Juice Wrld', url: 'https://en.wikipedia.org/wiki/Juice_Wrld' }
		],
		tags: ['Chicago', 'Carmela Wallace', 'early life']
	},
	{
		slug: 'juicethekidd-first-soundcloud-uploads',
		date: '2015-01-01',
		precision: 'year',
		dateline: 'HOMEWOOD, Ill.',
		headline: 'As “JuicetheKidd,” a Homewood teenager starts uploading songs to SoundCloud',
		dek: 'His first upload, “Forever,” arrives during his high-school years. The name “Juice” is a nod to Tupac’s 1992 film.',
		category: 'Career',
		era: 'origins',
		body: [
			'While a student at Homewood-Flossmoor High School, Higgins began posting songs to SoundCloud under the name JuicetheKidd. His first track, “Forever,” went up in 2015.',
			'The “Juice” came from *Juice*, the 1992 film starring Tupac Shakur. He later changed his name to Juice WRLD, saying the “WRLD” reflected his ambition to take over the world.',
			'He graduated from Homewood-Flossmoor in 2017 and worked briefly at a factory while continuing to record. Within a year, the songs he was uploading for free would set off a label bidding war.'
		],
		facts: [
			{ label: 'First upload', value: '“Forever” (2015)' },
			{ label: 'School', value: 'Homewood-Flossmoor High School, class of 2017' }
		],
		sources: [
			{ outlet: 'Wikipedia', title: 'Juice Wrld', url: 'https://en.wikipedia.org/wiki/Juice_Wrld' },
			{
				outlet: 'H-F Chronicle',
				title: 'History-making music: How Juice WRLD’s music touched millions of hearts',
				url: 'https://www.hfchronicle.com/2024/02/12/how-juice-wrlds-music-touched-millions-of-hearts/'
			}
		],
		tags: ['SoundCloud', 'Homewood-Flossmoor']
	},
	{
		slug: 'juicewrld-9-9-9-ep-released',
		date: '2017-06-15',
		headline: 'Juice WRLD self-releases the *9 9 9* EP on SoundCloud',
		dek: 'The project’s title becomes his signature: 999, the idea of turning something negative into something positive.',
		category: 'Releases',
		era: 'origins',
		body: [
			'On June 15, 2017, Juice WRLD self-released *JuiceWrld 9 9 9*, a short EP, on SoundCloud. Among its songs was “Lucid Dreams (Forget Me),” built by producer Nick Mira on an interpolation of Sting’s 1993 song “Shape of My Heart.”',
			'He explained the number as 666 turned upside down: taking whatever bad situation life hands you and flipping it into something good. 999 became his calling card, and years later it gave its name to the foundation his mother started in his memory.',
			'After he signed with Grade A Productions and Interscope, the EP was re-released commercially on March 13, 2018.'
		],
		facts: [
			{ label: 'Released', value: 'June 15, 2017 (SoundCloud)' },
			{ label: 'Re-released', value: 'March 13, 2018 (Grade A / Interscope)' },
			{ label: 'Key track', value: '“Lucid Dreams (Forget Me)”' }
		],
		sources: [
			{ outlet: 'Wikipedia', title: 'JuiceWrld 9 9 9', url: 'https://en.wikipedia.org/wiki/JuiceWrld_9_9_9' }
		],
		tags: ['999', 'Nick Mira', 'Lucid Dreams']
	},

	// ───────────────────────────── Goodbye & Good Riddance ─────────────────────────────
	{
		slug: 'all-girls-are-the-same-video-grade-a',
		date: '2018-02-25',
		headline: '“All Girls Are the Same” video lands as Juice WRLD signs with Lil Bibby’s Grade A',
		dek: 'A Cole Bennett-directed clip on Lyrical Lemonade helps turn a SoundCloud buzz into a full-blown label bidding war.',
		category: 'Career',
		era: 'breakout',
		body: [
			'Juice WRLD’s momentum became something bigger in February 2018. Chicago rapper Lil Bibby signed him to Grade A Productions, the label Bibby co-founded, finalizing the paperwork that month, according to Complex.',
			'On February 25, Lyrical Lemonade published the music video for “All Girls Are the Same,” directed by the outlet’s founder, Cole Bennett. The clip spread quickly, and with it the interest of major labels.',
			'The song was officially released as a single on April 13, 2018. Bennett would go on to direct several of Juice WRLD’s best-known videos, including “Lucid Dreams” and “Robbery.”'
		],
		facts: [
			{ label: 'Video premiere', value: 'February 25, 2018' },
			{ label: 'Director', value: 'Cole Bennett (Lyrical Lemonade)' },
			{ label: 'Label', value: 'Grade A Productions' }
		],
		sources: [
			{
				outlet: 'Complex',
				title: 'Juice WRLD shares “All Girls Are the Same” video',
				url: 'https://www.complex.com/music/2018/02/juice-wrld-all-girls-are-the-same-video'
			},
			{
				outlet: 'Complex',
				title: 'The team behind Juice WRLD',
				url: 'https://www.complex.com/music/2019/03/juice-wrld-interviews-team-behind-him'
			},
			{ outlet: 'Wikipedia', title: 'All Girls Are the Same', url: 'https://en.wikipedia.org/wiki/All_Girls_Are_the_Same' }
		],
		tags: ['Lil Bibby', 'Cole Bennett', 'Lyrical Lemonade']
	},
	{
		slug: 'interscope-deal-3-million',
		date: '2018-03-01',
		precision: 'month',
		headline: 'Juice WRLD signs with Interscope in a deal reported at more than $3 million',
		dek: 'After a bidding war, the 19-year-old lands a joint-venture deal through Grade A Productions.',
		category: 'Career',
		era: 'breakout',
		body: [
			'In March 2018, Billboard reported that Juice WRLD had signed with Interscope Records in a deal worth more than $3 million, according to sources. Interscope confirmed the signing but did not disclose terms.',
			'The agreement was structured as a joint venture with Grade A Productions, Lil Bibby’s label, which had signed him weeks earlier. Grade A and Interscope would remain his partners for the rest of his career — and steward his catalog after it.',
			'He was 19, and only about nine months removed from self-releasing his first EP.'
		],
		facts: [
			{ label: 'Label', value: 'Grade A Productions / Interscope Records' },
			{ label: 'Reported value', value: 'More than $3 million' }
		],
		sources: [
			{
				outlet: 'Billboard',
				title: 'Juice WRLD signs with Interscope in $3 million joint venture',
				url: 'https://www.billboard.com/articles/columns/hip-hop/8244598/juice-wrld-signs-interscope-3-million-joint-venture'
			},
			{
				outlet: 'XXL',
				title: 'Juice WRLD inks $3 million record deal with Interscope',
				url: 'https://www.xxlmag.com/juice-wrld-inks-3-million-record-deal-with-interscope/'
			}
		],
		tags: ['Interscope', 'Grade A', 'Lil Bibby']
	},
	{
		slug: 'lucid-dreams-official-single-and-video',
		date: '2018-05-04',
		headline: '“Lucid Dreams” gets an official release and a haunting Cole Bennett video',
		dek: 'The heartbreak song that started on SoundCloud is pushed to radio and streaming — and starts to climb.',
		category: 'Releases',
		era: 'breakout',
		body: [
			'On May 4, 2018, “Lucid Dreams” was officially released as a single, accompanied by a music video directed by Cole Bennett in which Juice WRLD is pursued by a ghostly figure — a fitting image for a song about a relationship he can’t stop replaying.',
			'Produced by Nick Mira of the Internet Money collective, the song is built on an interpolation of Sting’s “Shape of My Heart.” Its sung, melodic hook and confessional verses about a breakup became a template for a wave of emo-leaning rap.',
			'By the fall it would be one of the biggest songs in the country.'
		],
		facts: [
			{ label: 'Released', value: 'May 4, 2018' },
			{ label: 'Producer', value: 'Nick Mira' },
			{ label: 'Interpolates', value: 'Sting, “Shape of My Heart” (1993)' }
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD has “Lucid Dreams” in Cole Bennett-directed video',
				url: 'https://hypebeast.com/2018/5/juice-wrld-lucid-dreams-cole-bennett-music-video'
			},
			{
				outlet: 'Wikipedia',
				title: 'Lucid Dreams (Juice Wrld song)',
				url: 'https://en.wikipedia.org/wiki/Lucid_Dreams_(Juice_Wrld_song)'
			}
		],
		tags: ['Lucid Dreams', 'Nick Mira', 'Cole Bennett', 'Sting']
	},
	{
		slug: 'goodbye-and-good-riddance-released',
		date: '2018-05-23',
		headline: 'Debut album *Goodbye & Good Riddance* arrives',
		dek: 'A breakup record anchored by “Lucid Dreams” and “All Girls Are the Same,” it debuts at No. 15 and keeps climbing.',
		category: 'Releases',
		era: 'breakout',
		featured: true,
		body: [
			'Juice WRLD released his debut studio album, *Goodbye & Good Riddance*, on May 23, 2018, through Grade A Productions and Interscope Records. Framed around the end of a relationship, it gathered his breakout songs — “All Girls Are the Same” and “Lucid Dreams” — alongside new material such as “Lean wit Me” and “Wasted” with Lil Uzi Vert.',
			'The album debuted at No. 15 on the Billboard 200 with about 39,000 equivalent album units. Rather than fading, it grew as “Lucid Dreams” took off, climbing to No. 4 later in 2018.',
			'It has since been reissued twice: a three-year anniversary edition in 2021 that added “734” and a “Lucid Dreams” remix featuring Lil Uzi Vert, and a five-year edition in 2023.'
		],
		facts: [
			{ label: 'Released', value: 'May 23, 2018' },
			{ label: 'Billboard 200', value: 'No. 15 debut; climbed to No. 4 in 2018' },
			{ label: 'First week', value: '~39,000 units' }
		],
		sources: [
			{
				outlet: 'Wikipedia',
				title: 'Goodbye & Good Riddance',
				url: 'https://en.wikipedia.org/wiki/Goodbye_%26_Good_Riddance'
			},
			{
				outlet: 'Billboard',
				title: 'Juice WRLD chart history: Billboard 200',
				url: 'https://www.billboard.com/artist/juice-wrld/chart-history/blp/'
			}
		],
		tags: ['Goodbye & Good Riddance', 'Lucid Dreams', 'debut album']
	},
	{
		slug: 'too-soon-ep-xxxtentacion-lil-peep-tribute',
		date: '2018-06-19',
		headline: 'A day after XXXTentacion’s killing, Juice WRLD releases the *Too Soon..* tribute EP',
		dek: '“Legends” and “Rich and Blind” honor XXXTentacion and Lil Peep — and “Legends” would take on a heavier meaning later.',
		category: 'Releases',
		era: 'breakout',
		body: [
			'XXXTentacion was shot and killed in Florida on June 18, 2018. The next day, Juice WRLD released *Too Soon..*, a two-song EP dedicated to him and to Lil Peep, who had died of an overdose in November 2017.',
			'The opening track, “Legends,” reflects on how many young artists were dying before their time; one line wonders whether his generation would even make it past 21. It debuted at No. 65 on the Billboard Hot 100.',
			'After Juice WRLD’s own death at 21 in December 2019, fans returned to the song in grief, and it climbed to a new peak of No. 29.'
		],
		facts: [
			{ label: 'Released', value: 'June 19, 2018' },
			{ label: 'Tracks', value: '“Legends,” “Rich and Blind”' },
			{ label: '“Legends” peak', value: 'No. 29 (after his death)' }
		],
		sources: [
			{
				outlet: 'Complex',
				title: 'Juice WRLD shares tribute songs for XXXTentacion and Lil Peep',
				url: 'https://www.complex.com/music/2018/06/juice-wrld-shares-tribute-songs-for-xxxtentacion-and-lil-peep'
			},
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD drops tribute songs for XXXTentacion & Lil Peep',
				url: 'https://hypebeast.com/2018/6/juice-wrld-xxxtentacion-lil-peep-tribute-legends-rich-and-blind'
			}
		],
		tags: ['XXXTentacion', 'Lil Peep', 'Legends'],
		sensitive: true
	},
	{
		slug: 'lucid-dreams-peaks-no-2-hot-100',
		date: '2018-10-06',
		headline: '“Lucid Dreams” climbs to No. 2 on the Billboard Hot 100',
		dek: 'Only Maroon 5 and Cardi B’s “Girls Like You” keeps the breakout single from the top spot.',
		category: 'Charts & Awards',
		era: 'breakout',
		featured: true,
		body: [
			'“Lucid Dreams” reached No. 2 on the Billboard Hot 100 chart dated October 6, 2018, held off only by Maroon 5’s “Girls Like You” featuring Cardi B. It was a remarkable climb for a song that had first appeared on SoundCloud more than a year earlier.',
			'It became the defining hit of his career. In 2020 his posthumous single “Come & Go” matched its No. 2 peak, and in 2022 “Lucid Dreams” was certified Diamond by the RIAA for 10 million U.S. units.'
		],
		facts: [
			{ label: 'Hot 100 peak', value: 'No. 2 (chart dated Oct. 6, 2018)' },
			{ label: 'Kept from No. 1 by', value: 'Maroon 5 feat. Cardi B, “Girls Like You”' }
		],
		sources: [
			{
				outlet: 'XXL',
				title: 'Juice WRLD’s “Lucid Dreams” hits No. 2 on Billboard Hot 100',
				url: 'https://www.xxlmag.com/juice-wrld-lucid-dreams-no-2-billboard-hot-100/'
			},
			{
				outlet: 'HotNewHipHop',
				title: 'Juice WRLD’s “Lucid Dreams” hits #2 on the Billboard Hot 100',
				url: 'https://hotnewhiphop.com/125389-juice-wrlds-lucid-dreams-peaks-at-2-on-the-billboard-hot-100-news'
			}
		],
		tags: ['Lucid Dreams', 'Hot 100']
	},
	{
		slug: 'wrld-on-drugs-future-no-2',
		date: '2018-10-19',
		headline: 'Future and Juice WRLD team up on *WRLD on Drugs*',
		dek: 'The collaborative mixtape debuts at No. 2 and is the most-streamed album of its week.',
		category: 'Releases',
		era: 'breakout',
		body: [
			'Juice WRLD and Future released *WRLD on Drugs*, a joint commercial mixtape, on October 19, 2018, preceded by the single “Fine China” on October 15.',
			'The project debuted at No. 2 on the Billboard 200 with 98,000 equivalent album units — behind only the *A Star Is Born* soundtrack — and was the week’s most-streamed album, with 123.4 million on-demand audio streams. It was Juice WRLD’s second top-10 album, arriving five months after his debut.',
			'Reviews were mixed, but the pairing of one of rap’s biggest stars with its fastest-rising newcomer showed how quickly Juice WRLD had moved to the center of the genre.'
		],
		facts: [
			{ label: 'Released', value: 'October 19, 2018' },
			{ label: 'Billboard 200', value: 'No. 2 debut, 98,000 units' },
			{ label: 'Lead single', value: '“Fine China”' }
		],
		sources: [
			{
				outlet: 'XXL',
				title: 'Future and Juice WRLD’s WRLD on Drugs debuts at No. 2 on Billboard 200',
				url: 'https://www.xxlmag.com/future-juice-wrlds-wrld-on-drugs-mixtape-no-2-billboard-200/'
			},
			{
				outlet: 'Hypebeast',
				title: 'First-week sales figures for Future & Juice WRLD’s WRLD on Drugs',
				url: 'https://hypebeast.com/2018/10/future-juice-wrld-on-drugs-first-week-sales-numbers'
			},
			{ outlet: 'Wikipedia', title: 'Wrld on Drugs', url: 'https://en.wikipedia.org/wiki/Wrld_on_Drugs' }
		],
		tags: ['Future', 'WRLD on Drugs', 'mixtape']
	},
	{
		slug: 'lucid-dreams-sting-royalties',
		date: '2018-11-17',
		headline: 'The “Lucid Dreams” royalty split with Sting becomes public',
		dek: 'Producer Nick Mira says Sting’s side took the lion’s share of royalties for the “Shape of My Heart” interpolation. Sting praises the song.',
		category: 'Legal',
		era: 'breakout',
		body: [
			'In November 2018, “Lucid Dreams” producer Nick Mira claimed on Twitter that Sting’s team had taken 85% of the song’s royalties because it interpolates “Shape of My Heart.” Mira later deleted the posts, and Sting has never confirmed the figure.',
			'Juice WRLD shrugged the issue off, saying he was making too much money to be upset about it. Sting, for his part, called the track a beautiful interpretation that stayed faithful to the original song’s form, and joked that it would help put his grandchildren through college.',
			'After Juice WRLD’s death, Sting called it a tragic loss for music, and a spokesperson said rumors that he had sued over the song were simply untrue.'
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD responds to Sting taking a cut of “Lucid Dreams”',
				url: 'https://hypebeast.com/2018/11/juice-wrld-sting-taking-lucid-dreams-profit-cut'
			},
			{
				outlet: 'The FADER',
				title: 'Sting mourns Juice WRLD’s “tragic” death, insists he didn’t sue over “Lucid Dreams”',
				url: 'https://www.thefader.com/2019/12/11/sting-mourns-juice-wrld-insists-didnt-sue-lucid-dreams'
			}
		],
		note: 'The 85% figure comes from Nick Mira’s since-deleted posts. Neither Sting nor Juice WRLD’s team has confirmed the exact split.',
		tags: ['Sting', 'Nick Mira', 'Lucid Dreams', 'royalties']
	},

	// ───────────────────────────── Death Race for Love ─────────────────────────────
	{
		slug: 'nicki-wrld-tour-opens-munich',
		date: '2019-02-21',
		dateline: 'MUNICH',
		headline: 'The Nicki Wrld Tour opens in Munich with Juice WRLD as co-headliner',
		dek: 'Announced in December as Future’s replacement, Juice WRLD spends five weeks playing European arenas with Nicki Minaj.',
		category: 'Tours & Live',
		era: 'death-race',
		body: [
			'Nicki Minaj announced in December 2018 that Juice WRLD would replace Future on the European leg of her tour, billed as The Nicki Wrld Tour. The run opened at Munich’s Olympiahalle on February 21, 2019, and wrapped at the end of March after about 19 shows.',
			'The tour put the 20-year-old in front of arena crowds across Europe in the weeks around the release of his second album. Minaj and Juice WRLD would be linked again years later, on her 2023 album *Pink Friday 2*.'
		],
		facts: [
			{ label: 'Dates', value: 'February 21 – March 28, 2019' },
			{ label: 'Shows', value: 'About 19, across Europe' }
		],
		sources: [
			{
				outlet: 'Complex',
				title: 'Nicki Minaj says Juice WRLD is replacing Future on European tour',
				url: 'https://complex.com/music/2018/12/nicki-minaj-juice-wrld-replacing-future-european-tour'
			},
			{
				outlet: 'Recording Academy',
				title: 'Nicki Minaj announces Europe tour with Juice WRLD',
				url: 'https://www.grammy.com/news/nicki-minaj-announces-europe-tour-juice-wrld/'
			},
			{ outlet: 'Wikipedia', title: 'The Nicki Wrld Tour', url: 'https://en.wikipedia.org/wiki/The_Nicki_Wrld_Tour' }
		],
		tags: ['Nicki Minaj', 'tour', 'Europe']
	},
	{
		slug: 'robbery-single-death-race-tour',
		date: '2019-02-01',
		precision: 'month',
		headline: '“Robbery” kicks off the *Death Race for Love* rollout',
		dek: 'A heartbroken lead single with another Cole Bennett video, followed by news of a North American headline tour.',
		category: 'Releases',
		era: 'death-race',
		body: [
			'In February 2019, Juice WRLD released “Robbery,” the lead single from his second album, with a music video directed by Cole Bennett. The song stayed in the wounded, melodic mode fans knew from “Lucid Dreams.”',
			'He also announced the Death Race for Love Tour, a North American headline run in support of the album, to follow his European dates with Nicki Minaj.'
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD shares Cole Bennett-directed video for “Robbery”',
				url: 'https://hypebeast.com/2019/2/juice-wrld-robbery-music-video-cole-bennett-stream'
			},
			{
				outlet: 'Recording Academy',
				title: 'Juice WRLD announces Death Race for Love tour',
				url: 'https://www.grammy.com/news/juice-wrld-announces-death-race-love-tour/'
			}
		],
		tags: ['Robbery', 'Cole Bennett', 'tour']
	},
	{
		slug: 'death-race-for-love-released',
		date: '2019-03-08',
		headline: '*Death Race for Love* is released',
		dek: 'A sprawling 22-track second album that mixes heartbreak ballads, rock-leaning songs and fast-talking freestyles.',
		category: 'Releases',
		era: 'death-race',
		body: [
			'Juice WRLD released his second studio album, *Death Race for Love*, on March 8, 2019. At 22 tracks, it was longer and more varied than his debut, moving between piano ballads, guitar-driven songs and the kind of off-the-cuff freestyles he was known for recording in the booth.',
			'Its packaging was styled like a retro racing video game, and its singles included “Robbery” and “Hear Me Calling.” Within days it was clear the album would be his biggest yet.'
		],
		facts: [
			{ label: 'Released', value: 'March 8, 2019' },
			{ label: 'Tracks', value: '22' },
			{ label: 'Singles', value: '“Robbery,” “Hear Me Calling”' }
		],
		sources: [
			{ outlet: 'Wikipedia', title: 'Death Race for Love', url: 'https://en.wikipedia.org/wiki/Death_Race_for_Love' },
			{
				outlet: 'Rolling Stone',
				title: 'On the Charts: Juice WRLD’s Death Race for Love drives to number one',
				url: 'https://www.rollingstone.com/music/music-news/juice-wrld-death-race-for-love-number-one-809413/'
			}
		],
		tags: ['Death Race for Love', 'album']
	},
	{
		slug: 'death-race-for-love-debuts-no-1',
		date: '2019-03-17',
		headline: '*Death Race for Love* debuts at No. 1 — Juice WRLD’s first chart-topping album',
		dek: '165,000 units in week one, and one of the biggest streaming weeks of the year.',
		category: 'Charts & Awards',
		era: 'death-race',
		featured: true,
		body: [
			'*Death Race for Love* debuted at No. 1 on the Billboard 200 chart dated March 23, 2019, with 165,000 equivalent album units, including 43,000 in traditional album sales, according to Nielsen Music. Streaming accounted for about 120,000 of those units — at the time the second-biggest streaming week of 2019 for an album, behind only Ariana Grande’s *Thank U, Next*.',
			'It was his first No. 1 album, and it sent him to the top of the Billboard Artist 100 for the first time. The album held No. 1 for a second week.'
		],
		facts: [
			{ label: 'Billboard 200', value: 'No. 1 (2 weeks)' },
			{ label: 'First week', value: '165,000 units (43,000 sales)' }
		],
		sources: [
			{
				outlet: 'The FADER',
				title: 'Juice WRLD’s Death Race for Love debuts at No. 1 on Billboard 200',
				url: 'https://www.thefader.com/2019/03/17/juice-wrlds-death-race-for-love-debuts-at-no-1-on-billboard-200'
			},
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD debuts at No. 1 on Billboard 200 chart',
				url: 'https://hypebeast.com/2019/3/juice-wrld-no-1-billboard-200'
			},
			{
				outlet: 'Billboard',
				title: 'Death Race for Love rules for second week at No. 1',
				url: 'https://www.billboard.com/pro/juice-wrld-death-race-for-love-rules-for-second-week-at-no-1-billboard-200-albums-chart'
			}
		],
		tags: ['Death Race for Love', 'Billboard 200', 'No. 1']
	},
	{
		slug: 'billboard-music-awards-top-new-artist',
		date: '2019-05-01',
		dateline: 'LAS VEGAS',
		headline: 'Juice WRLD wins Top New Artist at the Billboard Music Awards',
		dek: 'He beats out Bazzi, Dua Lipa, Ella Mai and Lil Baby at the MGM Grand Garden Arena.',
		category: 'Charts & Awards',
		era: 'death-race',
		body: [
			'At the 2019 Billboard Music Awards, held May 1 at the MGM Grand Garden Arena in Las Vegas, Juice WRLD won Top New Artist. The other finalists were Bazzi, Dua Lipa, Ella Mai and Lil Baby.',
			'Billboard Music Awards are based on chart performance, and the win reflected a year in which “Lucid Dreams,” *Goodbye & Good Riddance* and *Death Race for Love* had been fixtures on Billboard’s charts.'
		],
		facts: [{ label: 'Award', value: 'Top New Artist, 2019 Billboard Music Awards' }],
		sources: [
			{
				outlet: 'Billboard',
				title: 'Billboard Music Awards 2019: Complete winners list',
				url: 'https://billboard.com/articles/news/awards/8509655/billboard-music-awards-2019-winners-list'
			},
			{
				outlet: 'Hypebeast',
				title: 'Here’s the complete winners list for the 2019 Billboard Music Awards',
				url: 'https://hypebeast.com/2019/5/billboard-drake-bts-juice-wrld-2019-winners-announced'
			}
		],
		tags: ['Billboard Music Awards', 'award']
	},
	{
		slug: 'yellowcard-sues-over-lucid-dreams',
		date: '2019-10-01',
		precision: 'month',
		headline: 'Yellowcard sues over “Lucid Dreams,” seeking $15 million',
		dek: 'The pop-punk band claims the hit copies melodic elements of its 2006 song “Holly Wood Died.”',
		category: 'Legal',
		era: 'death-race',
		body: [
			'In October 2019, the band Yellowcard filed a copyright lawsuit claiming that “Lucid Dreams” copied melodic elements of “Holly Wood Died,” a song it released in 2006. The suit sought more than $15 million in damages, along with past and future royalties.',
			'The case was put on hold after Juice WRLD’s death that December, until his estate named an executor. Yellowcard dropped the suit in July 2020.'
		],
		sources: [
			{
				outlet: 'Billboard',
				title: 'Yellowcard ends copyright lawsuit against Juice WRLD over “Lucid Dreams”',
				url: 'https://www.billboard.com/articles/business/9425725/yellowcard-ends-copyright-lawsuit-juice-wrld-lucid-dreams'
			},
			{
				outlet: 'Complex',
				title: 'Yellowcard drops $15 million copyright lawsuit against Juice WRLD',
				url: 'https://www.complex.com/music/2020/07/yellowcard-drops-15-million-copyright-lawsuit-against-juice-wrld-lucid-dreams'
			}
		],
		tags: ['Yellowcard', 'lawsuit', 'Lucid Dreams']
	},
	{
		slug: 'bandit-youngboy-top-10',
		date: '2019-10-04',
		headline: '“Bandit” with YoungBoy Never Broke Again becomes a top-10 hit',
		dek: 'It debuts at No. 11, peaks at No. 10 — and turns out to be the last single Juice WRLD released in his lifetime.',
		category: 'Releases',
		era: 'death-race',
		body: [
			'Juice WRLD and YoungBoy Never Broke Again released “Bandit” on October 4, 2019, as a stand-alone single. It debuted at No. 11 on the Billboard Hot 100 and rose to a No. 10 peak the following week — Juice WRLD’s second top-10 hit after “Lucid Dreams,” and YoungBoy’s highest-charting song at the time.',
			'“Bandit” was later added to *Death Race for Love* as a bonus track. It was the final single Juice WRLD released before his death two months later.'
		],
		facts: [
			{ label: 'Released', value: 'October 4, 2019' },
			{ label: 'Hot 100 peak', value: 'No. 10' }
		],
		sources: [
			{
				outlet: 'Wikipedia',
				title: 'Bandit (Juice Wrld and YoungBoy Never Broke Again song)',
				url: 'https://en.wikipedia.org/wiki/Bandit_(Juice_Wrld_and_YoungBoy_Never_Broke_Again_song)'
			},
			{
				outlet: 'Billboard',
				title: 'Juice WRLD chart history: Hot 100',
				url: 'https://www.billboard.com/artist/juice-wrld/chart-history/hsi/'
			}
		],
		tags: ['YoungBoy Never Broke Again', 'Bandit', 'Hot 100']
	},
	{
		slug: 'juice-wrld-dies-at-21',
		date: '2019-12-08',
		dateline: 'CHICAGO',
		headline: 'Juice WRLD dies at 21 after a medical emergency at Midway Airport',
		dek: 'He suffered a seizure shortly after his private jet landed from California and was pronounced dead at a nearby hospital.',
		category: 'Life',
		era: 'death-race',
		featured: true,
		sensitive: true,
		body: [
			'Juice WRLD died early on December 8, 2019, after suffering a seizure at Chicago Midway International Airport. His private jet had flown in from Los Angeles, and Chicago police and federal agents — acting on a tip that the plane was carrying guns and drugs — were searching its luggage when he went into medical distress.',
			'A federal agent administered naloxone, the opioid-overdose antidote. He was taken to Advocate Christ Medical Center in Oak Lawn, Illinois, where he was pronounced dead. He had turned 21 six days earlier.',
			'Authorities reported finding about 70 pounds of marijuana, six bottles of prescription codeine cough syrup and three firearms in the luggage. Two members of his security team were charged with misdemeanor weapons offenses.',
			'Tributes poured in from across music. His death came about 18 months after the killing of XXXTentacion and two years after the death of Lil Peep — the artists he had mourned on *Too Soon..* — and renewed a painful public conversation about opioids and prescription-drug abuse among young artists.'
		],
		facts: [
			{ label: 'Died', value: 'December 8, 2019 (age 21)' },
			{ label: 'Where', value: 'Midway Airport; pronounced dead in Oak Lawn, Ill.' }
		],
		sources: [
			{
				outlet: 'CBS Chicago',
				title: 'Two members of Juice WRLD’s security team arrested at Midway Airport',
				url: 'https://www.cbsnews.com/chicago/news/two-members-of-juice-wrlds-security-team-arrested-at-midway-airport'
			},
			{
				outlet: 'XXL',
				title: 'Juice WRLD suffered seizure as federal agents searched luggage',
				url: 'https://www.xxlmag.com/juice-wrld-seizure-federal-agents-searched-luggage/'
			},
			{
				outlet: 'Complex',
				title: 'Juice WRLD obituary',
				url: 'https://www.complex.com/music/a/grant-rindner/juice-wrld-obituary'
			}
		],
		tags: ['death', 'Midway Airport', 'Chicago']
	},
	{
		slug: 'family-statement-addiction-knows-no-boundaries',
		date: '2019-12-12',
		headline: 'Juice WRLD’s family speaks about his struggle with prescription drugs',
		dek: '“Addiction knows no boundaries,” his mother, Carmela Wallace, says, hoping his story helps others.',
		category: 'Life',
		era: 'death-race',
		sensitive: true,
		body: [
			'Four days after his death, Juice WRLD’s mother, Carmela Wallace, released a statement on behalf of the family. She said they had loved Jarad with all their hearts and could not believe their time with him had been cut short.',
			'She acknowledged that he had battled prescription drug dependency, something he addressed often in his music, and wrote that addiction “knows no boundaries and its impact goes way beyond the person fighting it.”',
			'The family said it hoped the conversations he started through his music — and his legacy — would help others win their own battles. That idea would shape the foundation Wallace launched in his name the following spring.'
		],
		sources: [
			{
				outlet: 'Rolling Stone',
				title: 'Juice WRLD’s mom hopes rapper’s addiction struggles will “help others win their battles”',
				url: 'https://www.rollingstone.com/music/music-news/juice-wrld-mom-addiction-statement-death-926179/'
			},
			{
				outlet: 'XXL',
				title: 'Juice WRLD’s mother releases statement on his death and drug addiction',
				url: 'https://www.xxlmag.com/juice-wrld-mother-statement-death-drug-addiction/'
			}
		],
		tags: ['Carmela Wallace', 'addiction', 'family']
	},
	{
		slug: 'funeral-harvey-illinois',
		date: '2019-12-13',
		dateline: 'HARVEY, Ill.',
		headline: 'Family and friends say goodbye at a funeral in Harvey, Illinois',
		dek: 'Fans gather separately at Chicago’s Cloud Gate to remember him.',
		category: 'Life',
		era: 'death-race',
		sensitive: true,
		body: [
			'Juice WRLD’s funeral was held on December 13, 2019, at Holy Temple Cathedral Church of God in Christ in Harvey, Illinois, south of Chicago. His mother, siblings and grandmother paid tribute, and friends including Ski Mask the Slump God and DJ Scheme were reported to be among those attending.',
			'In downtown Chicago, fans held their own memorial at Cloud Gate, the sculpture better known as the Bean.'
		],
		sources: [
			{
				outlet: 'TMZ',
				title: 'Juice WRLD’s family, friends gather for funeral in Illinois',
				url: 'https://www.tmz.com/2019/12/13/juice-wrld-family-friends-gather-funeral-illinois/'
			},
			{
				outlet: 'ABC7 Chicago',
				title: 'Funeral held for Chicago-born rapper; fans hold memorial at the Bean',
				url: 'https://abc7chicago.com/post/juice-wrld-funeral-held-fans-hold-memorial-at-the-bean/5753764/'
			}
		],
		tags: ['funeral', 'Chicago', 'memorial']
	},

	// ───────────────────────────── Legends Never Die ─────────────────────────────
	{
		slug: 'eminem-godzilla-debuts-no-3',
		date: '2020-01-17',
		headline: 'Eminem’s “Godzilla” featuring Juice WRLD debuts at No. 3',
		dek: 'Released six weeks after his death, the collaboration becomes his first No. 1 single in the UK.',
		category: 'Charts & Awards',
		era: 'legends',
		body: [
			'Eminem surprise-released *Music to Be Murdered By* on January 17, 2020. Its track “Godzilla” featured a verse and hook from Juice WRLD, recorded before his death.',
			'“Godzilla” debuted at No. 3 on the Billboard Hot 100 with 41.1 million U.S. streams and 24,000 downloads in its first week — Juice WRLD’s third career top-10 hit and Eminem’s 22nd. In the UK it went to No. 1, Juice WRLD’s first chart-topping single there.',
			'The two would be paired again in 2023 on “Lace It,” a song about addiction.'
		],
		facts: [
			{ label: 'Hot 100', value: 'No. 3 debut' },
			{ label: 'UK Singles Chart', value: 'No. 1' }
		],
		sources: [
			{
				outlet: 'Complex',
				title: 'Eminem and Juice WRLD’s “Godzilla” debuts in Billboard Hot 100 top 3',
				url: 'https://www.complex.com/music/2020/01/eminem-juice-wrld-godzilla-top-3-debut-billboard-hot-100'
			},
			{ outlet: 'Wikipedia', title: 'Godzilla (Eminem song)', url: 'https://en.wikipedia.org/wiki/Godzilla_(Eminem_song)' }
		],
		tags: ['Eminem', 'Godzilla', 'UK']
	},
	{
		slug: 'medical-examiner-accidental-overdose',
		date: '2020-01-22',
		dateline: 'CHICAGO',
		headline: 'Medical examiner rules Juice WRLD’s death an accidental overdose',
		dek: 'The Cook County Medical Examiner’s Office cites oxycodone and codeine toxicity.',
		category: 'Life',
		era: 'legends',
		sensitive: true,
		body: [
			'On January 22, 2020, the Cook County Medical Examiner’s Office announced that Jarad Higgins died as a result of oxycodone and codeine toxicity, and ruled the manner of death an accident.',
			'The office had said in December that additional studies, including toxicology, were needed before it could determine the cause. The ruling confirmed what his family had already acknowledged publicly: that he had struggled with dependency on prescription opioids, a subject he wrote about openly.',
			'Oxycodone is the active ingredient in painkillers such as Percocet; codeine is an opioid found in some prescription cough syrups.'
		],
		facts: [
			{ label: 'Cause', value: 'Oxycodone and codeine toxicity' },
			{ label: 'Manner', value: 'Accident' }
		],
		sources: [
			{
				outlet: 'NPR',
				title: 'Juice WRLD cause of death was accidental overdose',
				url: 'https://npr.org/2020/01/22/798756656/juice-wrld-cause-of-death-was-accidental-overdose'
			},
			{
				outlet: 'NBC News',
				title: 'Juice WRLD died of oxycodone and codeine overdose, medical examiner says',
				url: 'https://www.nbcnews.com/pop-culture/pop-culture-news/juice-wrld-died-oxycodone-codeine-overdose-coroner-says-n1120666'
			}
		],
		tags: ['medical examiner', 'opioids']
	},
	{
		slug: 'live-free-999-fund-launched',
		date: '2020-04-22',
		headline: 'Juice WRLD’s mother launches the Live Free 999 Fund',
		dek: 'The fund will support young people struggling with addiction, anxiety and depression.',
		category: 'Legacy',
		era: 'legends',
		featured: true,
		sensitive: true,
		body: [
			'On April 22, 2020, Carmela Wallace announced the Live Free 999 Fund in her son’s honor. It was set up to support young people dealing with addiction, anxiety and depression, especially through programs that help them work through mental-health challenges with positive outlets — the way Jarad did with music.',
			'Grade A Productions and Interscope Records pledged additional support. The fund operates through the Entertainment Industry Foundation, a 501(c)(3) charity. Around World Mental Health Day that October, Wallace published an open letter about her son’s struggles with addiction, anxiety and depression.',
			'The name draws on 999, his long-running symbol for turning pain into something positive.'
		],
		facts: [
			{ label: 'Announced', value: 'April 22, 2020' },
			{ label: 'Founder', value: 'Carmela Wallace' },
			{ label: 'Focus', value: 'Youth addiction, anxiety and depression' }
		],
		sources: [
			{
				outlet: 'Complex',
				title: 'Juice WRLD’s mom establishes Live Free 999 Fund to honor his legacy',
				url: 'https://www.complex.com/music/2020/04/juice-wrld-mom-establishes-live-free-999-fund-to-honor-legacy'
			},
			{
				outlet: 'Billboard',
				title: 'Juice WRLD’s mom pens letter for World Mental Health Day',
				url: 'https://www.billboard.com/articles/columns/hip-hop/9463681/juice-wrld-mom-letter-world-mental-health-day'
			},
			{
				outlet: 'Entertainment Industry Foundation',
				title: 'Live Free 999',
				url: 'https://www.eifoundation.org/partners/live-free-999'
			}
		],
		tags: ['Live Free 999', 'Carmela Wallace', 'mental health']
	},
	{
		slug: 'righteous-first-posthumous-single',
		date: '2020-04-24',
		headline: '“Righteous” arrives as Juice WRLD’s first posthumous solo single',
		dek: 'Recorded in his Los Angeles home studio, the song reunites him with “Lucid Dreams” producer Nick Mira.',
		category: 'Releases',
		era: 'legends',
		body: [
			'Four months after his death, Grade A and Interscope released “Righteous” on April 24, 2020 — Juice WRLD’s first posthumous single as lead artist. The song was recorded in his home studio in Los Angeles and produced with Nick Mira.',
			'It became the lead single of his first posthumous album, *Legends Never Die*, released that July.'
		],
		sources: [
			{
				outlet: 'Rolling Stone',
				title: 'Hear Juice WRLD’s first posthumous single “Righteous”',
				url: 'https://www.rollingstone.com/music/music-news/juice-wrld-righteous-song-989314/'
			},
			{ outlet: 'Wikipedia', title: 'Righteous (song)', url: 'https://en.wikipedia.org/wiki/Righteous_(song)' }
		],
		tags: ['Righteous', 'Nick Mira', 'posthumous']
	},
	{
		slug: 'come-and-go-marshmello',
		date: '2020-07-09',
		headline: '“Come & Go” with Marshmello previews *Legends Never Die*',
		dek: 'Released the day before the album, it debuts at No. 2 — tying “Lucid Dreams” as his highest-charting hit.',
		category: 'Releases',
		era: 'legends',
		body: [
			'Juice WRLD and Marshmello’s “Come & Go” was released on July 9, 2020, as the fourth single from *Legends Never Die*, setting Juice WRLD’s melodies over guitar-driven, pop-punk-leaning production.',
			'It debuted at No. 2 on the Billboard Hot 100, matching the peak of “Lucid Dreams.” Marshmello and Juice WRLD would reunite on later posthumous singles, including “Bye Bye” in 2022 and “We Don’t Get Along” in 2026.'
		],
		facts: [
			{ label: 'Released', value: 'July 9, 2020' },
			{ label: 'Hot 100 peak', value: 'No. 2' }
		],
		sources: [
			{ outlet: 'Wikipedia', title: 'Come & Go (song)', url: 'https://en.wikipedia.org/wiki/Come_%26_Go_(song)' },
			{
				outlet: 'Rolling Stone',
				title: 'RS Charts: “Come & Go” debuts at number one as Juice WRLD dominates',
				url: 'https://www.rollingstone.com/music/music-news/rs-charts-top-100-juice-wrld-legends-never-die-1028394'
			}
		],
		tags: ['Marshmello', 'Come & Go']
	},
	{
		slug: 'legends-never-die-released',
		date: '2020-07-10',
		headline: '*Legends Never Die*, Juice WRLD’s first posthumous album, is released',
		dek: 'Completed from the songs he left behind, it features Marshmello, Halsey, Polo G, Trippie Redd and The Kid Laroi.',
		category: 'Releases',
		era: 'legends',
		body: [
			'*Legends Never Die* was released on July 10, 2020, seven months after Juice WRLD’s death. Grade A Productions, his family and his collaborators assembled it from the large catalog of songs he had recorded.',
			'Guests included Marshmello on “Come & Go,” Halsey on “Life’s a Mess,” Trippie Redd on “Tell Me U Luv Me,” and Polo G, The Kid Laroi and Marshmello on “Hate the Other Side.” The album also featured “Righteous,” “Wishing Well” and “Conversations.”',
			'Its title echoed “Legends,” the 2018 song he wrote mourning XXXTentacion and Lil Peep.'
		],
		facts: [
			{ label: 'Released', value: 'July 10, 2020' },
			{ label: 'Lead single', value: '“Righteous”' }
		],
		sources: [
			{
				outlet: 'Wikipedia',
				title: 'Legends Never Die (Juice Wrld album)',
				url: 'https://en.wikipedia.org/wiki/Legends_Never_Die_(Juice_Wrld_album)'
			}
		],
		tags: ['Legends Never Die', 'posthumous', 'album']
	},
	{
		slug: 'legends-never-die-debuts-no-1-record-week',
		date: '2020-07-19',
		headline: '*Legends Never Die* debuts at No. 1 with 497,000 units',
		dek: 'Five of its songs land in the Hot 100’s top 10 at once, and it’s the biggest posthumous debut since 2Pac in 1997.',
		category: 'Charts & Awards',
		era: 'legends',
		featured: true,
		body: [
			'*Legends Never Die* debuted at No. 1 on the Billboard 200 chart dated July 25, 2020, with 497,000 equivalent album units, including 209,000 in album sales — at that point the biggest week for any album in 2020, ahead of The Weeknd’s *After Hours*.',
			'It was also the year’s largest streaming week to that point and, according to Interscope, the most successful posthumous debut since 2Pac’s *R U Still Down? (Remember Me)* in 1997.',
			'On the Hot 100, five songs from the album reached the top 10 in the same week: “Come & Go” (No. 2), “Wishing Well” (No. 5), “Conversations” (No. 7), “Life’s a Mess” (No. 9) and “Hate the Other Side” (No. 10). The album held No. 1 for a second week.'
		],
		facts: [
			{ label: 'Billboard 200', value: 'No. 1 (2 weeks)' },
			{ label: 'First week', value: '497,000 units (209,000 sales)' },
			{ label: 'Hot 100 top 10s', value: 'Five in one week' }
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD debuts at No. 1 on Billboard 200 with biggest opening week of 2020',
				url: 'https://hypebeast.com/2020/7/juice-wrld-legends-never-die-no-1-debut-billboard-200'
			},
			{
				outlet: 'XXL',
				title: 'Juice WRLD’s Legends Never Die debuts at No. 1 on Billboard 200',
				url: 'https://www.xxlmag.com/juice-wrld-legends-never-die-album-debuts-number-1-billboard/'
			},
			{
				outlet: 'Billboard',
				title: 'Legends Never Die tops the Billboard 200 for a second week',
				url: 'https://www.billboard.com/pro/juice-wrld-legends-never-die-tops-billboard-200-week-2'
			}
		],
		note: 'Unit figures are Billboard’s (MRC Data). Rolling Stone’s separate album chart counted 517,800 units for the same week.',
		tags: ['Legends Never Die', 'Billboard 200', 'record']
	},
	{
		slug: 'yellowcard-drops-lawsuit',
		date: '2020-07-27',
		headline: 'Yellowcard drops its “Lucid Dreams” lawsuit',
		dek: 'The band says it won’t pursue the case against the rapper’s grieving mother. The estate says there was no settlement.',
		category: 'Legal',
		era: 'legends',
		body: [
			'Yellowcard voluntarily dismissed its copyright suit over “Lucid Dreams” in July 2020. The case had been paused after Juice WRLD’s death until his mother, Carmela Wallace, was named executor of his estate.',
			'A lawyer for the band said it had decided not to pursue the lawsuit against the rapper’s grieving mother. Christine Lepera, a lawyer for the estate, said no settlement had been reached and the song’s credits would not change. The dismissal was without prejudice, meaning the band could in theory refile.'
		],
		sources: [
			{
				outlet: 'Billboard',
				title: 'Yellowcard ends copyright lawsuit against Juice WRLD over “Lucid Dreams”',
				url: 'https://www.billboard.com/articles/business/9425725/yellowcard-ends-copyright-lawsuit-juice-wrld-lucid-dreams'
			},
			{
				outlet: 'Digital Music News',
				title: 'Juice WRLD copyright infringement lawsuit dismissed',
				url: 'https://www.digitalmusicnews.com/2020/07/27/juice-wrld-copyright-infringement-lawsuit-dismissed/'
			}
		],
		tags: ['Yellowcard', 'lawsuit', 'estate']
	},
	{
		slug: 'american-music-awards-favorite-male-rap',
		date: '2020-11-22',
		headline: 'Juice WRLD wins Favorite Male Artist – Rap/Hip-Hop at the American Music Awards',
		dek: 'The posthumous honor comes nearly a year after his death; he wins over DaBaby and Roddy Ricch.',
		category: 'Charts & Awards',
		era: 'legends',
		body: [
			'At the 2020 American Music Awards on November 22, Juice WRLD was named Favorite Male Artist – Rap/Hip-Hop, winning over fellow nominees DaBaby and Roddy Ricch.',
			'The award came almost a year after his death, capping a year in which *Legends Never Die* opened with one of 2020’s biggest weeks. It joined the Top New Artist award he won at the 2019 Billboard Music Awards.'
		],
		facts: [{ label: 'Award', value: 'Favorite Male Artist – Rap/Hip-Hop, 2020 AMAs' }],
		sources: [
			{
				outlet: 'TVLine',
				title: 'American Music Awards 2020: Complete list of winners',
				url: 'https://tvline.com/2020/11/22/american-music-awards-2020-winners-list/'
			},
			{
				outlet: 'Star Tribune (AP)',
				title: 'List of winners at the 2020 American Music Awards',
				url: 'https://www.startribune.com/list-of-winners-at-the-2020-american-music-awards/573164401/'
			}
		],
		tags: ['American Music Awards', 'award', 'posthumous']
	},
	{
		slug: 'riaa-50-certifications-in-one-day',
		date: '2021-10-29',
		headline: 'The RIAA awards Juice WRLD 50 new gold and platinum certifications in one day',
		dek: 'The batch spans his albums, singles and features — a measure of how heavily his catalog kept streaming.',
		category: 'Charts & Awards',
		era: 'legends',
		body: [
			'On October 29, 2021, the Recording Industry Association of America awarded Juice WRLD 50 new gold and platinum certifications at once, reflecting how heavily his catalog continued to stream nearly two years after his death.',
			'“Lucid Dreams” would cross the 10-million-unit Diamond threshold a few months later.'
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD earns 50 posthumous platinum and gold certifications',
				url: 'https://hypebeast.com/2021/11/juice-wrld-50-posthumous-platinum-gold-certifications'
			},
			{
				outlet: 'Complex',
				title: 'Juice WRLD earns 50 posthumous platinum and gold certifications',
				url: 'https://www.complex.com/music/a/mack/juice-wrld-50-posthumous-platinum-gold-certifications'
			}
		],
		tags: ['RIAA', 'certifications']
	},
	{
		slug: 'first-juice-wrld-day-united-center',
		date: '2021-12-09',
		dateline: 'CHICAGO',
		headline: 'The first Juice WRLD Day fills Chicago’s United Center',
		dek: 'A tribute concert and album preview on the eve of *Fighting Demons*, streamed worldwide by Amazon Music.',
		category: 'Tours & Live',
		era: 'legends',
		body: [
			'On December 9, 2021, the first Juice WRLD Day was held at Chicago’s United Center, produced by the Live Free 999 Foundation with Amazon Music, which livestreamed it on its app and Twitch channel.',
			'Collaborators including Trippie Redd, Ski Mask the Slump God and DJ Scheme performed, and Cole Bennett, Lil Bibby and Carmela Wallace appeared on stage. The night doubled as a preview of *Fighting Demons*, released the next day, and included an exclusive look at the HBO documentary *Into the Abyss*.',
			'Juice WRLD Day returned to the United Center each year through 2024, when its fourth edition was billed as the last.'
		],
		sources: [
			{
				outlet: 'Complex',
				title: 'How to stream Juice WRLD Day',
				url: 'https://www.complex.com/music/juice-wrld-day-stream'
			},
			{
				outlet: 'Revolt',
				title: 'Juice WRLD Day: Memorable moments',
				url: 'https://www.revolt.tv/article/2021-12-15/144401/juice-wrld-day-memorable-moments/'
			}
		],
		tags: ['Juice WRLD Day', 'United Center', 'Live Free 999']
	},
	{
		slug: 'fighting-demons-released',
		date: '2021-12-10',
		headline: '*Fighting Demons* is released, confronting addiction and mental health head-on',
		dek: 'The second posthumous album lands two days after the second anniversary of his death.',
		category: 'Releases',
		era: 'legends',
		sensitive: true,
		body: [
			'Juice WRLD’s second posthumous album, *Fighting Demons*, was released on December 10, 2021. Its songs dealt directly with themes he returned to throughout his career: addiction, anxiety, depression and mortality.',
			'The album was preceded by the single “Already Dead,” and its release was bracketed by the first Juice WRLD Day in Chicago the night before and, a week later, the HBO documentary *Into the Abyss*.'
		],
		facts: [
			{ label: 'Released', value: 'December 10, 2021' },
			{ label: 'Lead single', value: '“Already Dead”' }
		],
		sources: [{ outlet: 'Wikipedia', title: 'Fighting Demons', url: 'https://en.wikipedia.org/wiki/Fighting_Demons' }],
		tags: ['Fighting Demons', 'posthumous', 'album']
	},
	{
		slug: 'into-the-abyss-hbo-documentary',
		date: '2021-12-16',
		headline: 'HBO’s *Juice WRLD: Into the Abyss* premieres',
		dek: 'Tommy Oliver’s documentary draws on hundreds of hours of footage to show his creativity and his struggles.',
		category: 'Film & Media',
		era: 'legends',
		sensitive: true,
		body: [
			'*Juice WRLD: Into the Abyss*, directed by Tommy Oliver, debuted on HBO and HBO Max on December 16, 2021. It had premiered a month earlier at AFI Fest, where it won the festival’s documentary audience award.',
			'Built from several hundred hours of footage shot during the last years of his life, the film includes unseen studio sessions, unreleased music and interviews with people close to him, and does not look away from his drug use and anxiety.',
			'It was the sixth and final film in HBO’s *Music Box* documentary series, created by Bill Simmons, who executive produced it.'
		],
		facts: [
			{ label: 'Director', value: 'Tommy Oliver' },
			{ label: 'Premiere', value: 'AFI Fest, November 2021' },
			{ label: 'HBO debut', value: 'December 16, 2021' }
		],
		sources: [
			{
				outlet: 'Warner Bros. Discovery',
				title: 'HBO documentary Juice WRLD: Into the Abyss debuts December 16',
				url: 'https://press.wbd.com/ca/media-release/hbo-0/hbo-documentary-juice-wrld-abyss-debuts-december-16'
			},
			{
				outlet: 'Wikipedia',
				title: 'Juice Wrld: Into the Abyss',
				url: 'https://en.wikipedia.org/wiki/Juice_Wrld:_Into_the_Abyss'
			}
		],
		tags: ['documentary', 'HBO', 'Tommy Oliver']
	},
	{
		slug: 'fighting-demons-debuts-no-2',
		date: '2021-12-19',
		headline: '*Fighting Demons* debuts at No. 2 on the Billboard 200',
		dek: 'Only Adele’s *30* keeps it from No. 1; it tops the R&B/Hip-Hop and Rap Albums charts.',
		category: 'Charts & Awards',
		era: 'legends',
		body: [
			'*Fighting Demons* opened at No. 2 on the Billboard 200 with 119,000 equivalent album units in the week ending December 16, 2021, according to MRC Data. Streaming accounted for 110,000 of them. Adele’s *30* held the top spot.',
			'The album debuted at No. 1 on Billboard’s Top R&B/Hip-Hop Albums and Top Rap Albums charts.'
		],
		facts: [
			{ label: 'Billboard 200', value: 'No. 2 debut' },
			{ label: 'First week', value: '119,000 units' }
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD’s Fighting Demons debuts at No. 2 on Billboard 200',
				url: 'https://hypebeast.com/2021/12/juice-wrld-fighting-demons-no-2-debut-billboard-200'
			},
			{
				outlet: 'Billboard',
				title: 'Fighting Demons hits No. 1 on Top R&B/Hip-Hop Albums',
				url: 'https://www.billboard.com/pro/juice-wrld-fighting-demons-number-1-rb-hip-hop-albums-chart'
			}
		],
		tags: ['Fighting Demons', 'Billboard 200']
	},

	// ───────────────────────────── The Party Never Ends ─────────────────────────────
	{
		slug: 'lucid-dreams-certified-diamond',
		date: '2022-02-05',
		headline: '“Lucid Dreams” is certified Diamond',
		dek: 'The breakout single passes 10 million U.S. units — the first Diamond award of his career.',
		category: 'Charts & Awards',
		era: 'party',
		featured: true,
		body: [
			'In February 2022, the RIAA certified “Lucid Dreams” Diamond, recognizing 10 million units in the United States — the first Diamond certification of Juice WRLD’s career. Lil Bibby announced the milestone on social media.',
			'Diamond is the RIAA’s highest certification. The song kept climbing: by 2023 it had passed 11 million certified units, and Juice WRLD’s career total had surpassed 100 million RIAA-certified units across albums, singles and features.'
		],
		facts: [
			{ label: 'Certification', value: 'RIAA Diamond (10× Platinum)' },
			{ label: 'Certified', value: 'February 2022' }
		],
		sources: [
			{
				outlet: 'AllHipHop',
				title: 'Juice WRLD earns first RIAA Diamond award for “Lucid Dreams”',
				url: 'https://allhiphop.com/news/juice-wrld-earns-first-riaa-diamond-award-for-lucid-dreams'
			},
			{
				outlet: 'American Songwriter',
				title: 'Juice WRLD reaches 100 million RIAA-certified units',
				url: 'https://americansongwriter.com/juice-wrld-reaches-100-million-riaa-certified-units'
			}
		],
		tags: ['Lucid Dreams', 'RIAA', 'Diamond']
	},
	{
		slug: 'goodbye-and-good-riddance-5-year-anniversary',
		date: '2023-05-18',
		headline: '*Goodbye & Good Riddance* returns in a five-year anniversary edition',
		dek: 'Long-leaked fan favorites “Glo’d Up” and “No Good” finally get official releases.',
		category: 'Releases',
		era: 'party',
		body: [
			'On May 18, 2023, Grade A and Interscope released a five-year anniversary edition of *Goodbye & Good Riddance*. It added two songs recorded around the time of the original album, “Glo’d Up” and “No Good,” both of which had circulated among fans as leaks.',
			'The reissue rearranged the tracklist and came with a pop-up shop in Los Angeles. An earlier three-year edition, in 2021, had added “734” and a “Lucid Dreams” remix featuring Lil Uzi Vert.'
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'The 5 Year Anniversary Edition of Juice WRLD’s Goodbye & Good Riddance arrives',
				url: 'https://hypebeast.com/2023/5/juice-wrld-goodbye-good-riddance-5-year-anniversary'
			},
			{
				outlet: 'The FADER',
				title: 'Two new Juice WRLD tracks, “No Good” and “Glo’d Up,” are out now',
				url: 'https://www.thefader.com/2023/05/18/two-new-juice-wrld-tracks-no-good-and-glod-up-are-out-now'
			}
		],
		tags: ['Goodbye & Good Riddance', 'reissue', 'anniversary']
	},
	{
		slug: 'third-juice-wrld-day',
		date: '2023-12-16',
		dateline: 'CHICAGO',
		headline: 'Thousands pack the United Center for the third Juice WRLD Day',
		dek: 'The annual celebration of his life returns to Chicago as his final album takes shape.',
		category: 'Tours & Live',
		era: 'party',
		body: [
			'The third annual Juice WRLD Day was held at Chicago’s United Center on December 16, 2023, drawing thousands of fans. Ahead of the event, Carmela Wallace reflected publicly on her son’s lasting legacy.',
			'Grade A had said a final Juice WRLD album was in the works. It would arrive almost a year later as *The Party Never Ends*.'
		],
		sources: [
			{
				outlet: 'FOX 32 Chicago',
				title: 'Thousands pack United Center for Juice WRLD Day 2023',
				url: 'https://www.fox32chicago.com/news/thousands-pack-united-center-for-juice-wrld-day-2023'
			},
			{
				outlet: 'ABC7 Chicago',
				title: 'Juice WRLD Day 2023 is at the United Center; mom reflects on rapper’s legacy',
				url: 'https://abc7chicago.com/amp/post/juice-wrld-day-2023-celebration-of-life-united-center-concert/14189727/'
			}
		],
		tags: ['Juice WRLD Day', 'United Center']
	},
	{
		slug: 'nicki-minaj-agats2-pink-friday-2',
		date: '2023-12-08',
		headline: 'Nicki Minaj revisits “All Girls Are the Same” with Juice WRLD on *Pink Friday 2*',
		dek: '“AGATS2 (Insecure)” reunites the former tourmates nearly five years after The Nicki Wrld Tour.',
		category: 'Releases',
		era: 'party',
		body: [
			'Nicki Minaj’s album *Pink Friday 2*, released December 8, 2023, included “AGATS2 (Insecure),” a song featuring Juice WRLD whose title nods to his 2018 breakout “All Girls Are the Same.”',
			'The two had co-headlined Europe together in 2019 on The Nicki Wrld Tour.'
		],
		sources: [
			{ outlet: 'Wikipedia', title: 'AGATS2 (Insecure)', url: 'https://en.wikipedia.org/wiki/AGATS2_(Insecure)' }
		],
		tags: ['Nicki Minaj', 'Pink Friday 2']
	},
	{
		slug: 'lace-it-eminem-benny-blanco',
		date: '2023-12-16',
		precision: 'month',
		headline: '“Lace It” with Eminem and benny blanco confronts addiction',
		dek: 'The lead single from what was billed as his final album reunites Juice WRLD with Eminem.',
		category: 'Releases',
		era: 'party',
		sensitive: true,
		body: [
			'“Lace It,” featuring Eminem and benny blanco, was released in mid-December 2023 as the lead single from *The Party Never Ends*, then billed as Juice WRLD’s final album. The song — produced by Eminem and benny blanco with Cashmere Cat and Happy Perez — is about the cycle of addiction.',
			'In his verse, Eminem, who has long spoken about his own recovery, names fellow artists lost to drugs. It was the pair’s second posthumous collaboration after 2020’s “Godzilla.” The release was reportedly delayed from its planned December 15 date.'
		],
		sources: [
			{
				outlet: 'Rolling Stone',
				title: 'Juice WRLD and Eminem warn of addiction’s “vicious cycle” on new song “Lace It”',
				url: 'https://www.rollingstone.com/music/music-news/juice-wrld-eminem-new-song-lace-it-1234931335/'
			},
			{
				outlet: 'The FADER',
				title: 'Juice WRLD, Eminem and benny blanco release “Lace It”',
				url: 'https://thefader.com/2023/12/18/juice-wrld-eminem-and-benny-blanco-release-lace-it'
			}
		],
		tags: ['Eminem', 'benny blanco', 'Lace It', 'addiction']
	},
	{
		slug: 'leaks-shaped-the-party-never-ends',
		date: '2024-11-01',
		precision: 'month',
		headline: 'Leaks of more than 1,000 songs shaped *The Party Never Ends*, Juice WRLD’s team says',
		dek: 'Ahead of the final album, his managers describe years of fighting unreleased music spilling online.',
		category: 'Career',
		era: 'party',
		body: [
			'In interviews ahead of *The Party Never Ends*, Juice WRLD’s managers at Grade A Productions described leaks as a defining challenge of his posthumous career, estimating that more than 1,000 of his songs had leaked online. They called the leaks distasteful and said they had repeatedly disrupted plans for the album.',
			'Lil Bibby told Variety that releasing more unreleased songs was pointless because they would probably just leak, and said that after *The Party Never Ends*, the era of new Juice WRLD albums was closed.'
		],
		sources: [
			{
				outlet: 'Variety',
				title: 'Juice WRLD’s final album: How delays helped shape The Party Never Ends',
				url: 'https://variety.com/2024/music/news/juice-wrld-the-party-never-ends-final-album-leaked-songs-1236215111/'
			},
			{
				outlet: 'Revolt',
				title: 'Juice WRLD’s managers recount “distasteful” leaks of over 1,000 songs',
				url: 'https://www.revolt.tv/article/juice-wrlds-managers-estimate-1000-songs-leaked-before-final-posthumous-lp'
			},
			{
				outlet: 'Rolling Stone',
				title: 'Meet the production team working to make Juice WRLD immortal',
				url: 'https://www.rollingstone.com/music/music-features/juice-wrld-the-party-never-ends-1235183991/'
			}
		],
		tags: ['leaks', 'Lil Bibby', 'Grade A']
	},
	{
		slug: 'the-party-never-ends-released',
		date: '2024-11-29',
		headline: '*The Party Never Ends*, billed as Juice WRLD’s final album, is released',
		dek: 'Arriving on Black Friday, days before the fifth anniversary of his death, it was meant to feel like a celebration.',
		category: 'Releases',
		era: 'party',
		featured: true,
		body: [
			'*The Party Never Ends* was released on November 29, 2024, through Grade A Productions and Interscope Records, almost five years after Juice WRLD’s death. Grade A presented it as his last album; Lil Bibby had written that the team wanted it to feel like “a Celebration/Party” of Juice’s life.',
			'The album included “Lace It” with Eminem and benny blanco. It was played for fans the next night at the fourth and final Juice WRLD Day at Chicago’s United Center.',
			'Reaction was mixed. Some fans welcomed a sense of closure; others questioned whether another posthumous release served his legacy.'
		],
		facts: [
			{ label: 'Released', value: 'November 29, 2024' },
			{ label: 'Label', value: 'Grade A Productions / Interscope' }
		],
		sources: [
			{
				outlet: 'HipHopDX',
				title: 'Juice WRLD’s The Party Never Ends first-week sales projections',
				url: 'https://hiphopdx.com/news/juice-wrld-the-party-never-ends-first-week-sales-projections/'
			},
			{
				outlet: 'Universal Music Canada',
				title: 'Juice WRLD drops final posthumous album The Party Never Ends',
				url: 'https://www.universalmusic.ca/press-releases/juice-wrld-drops-final-posthumous-album-the-party-never-ends'
			},
			{ outlet: 'Wikipedia', title: 'The Party Never Ends', url: 'https://en.wikipedia.org/wiki/The_Party_Never_Ends' }
		],
		tags: ['The Party Never Ends', 'final album', 'posthumous']
	},
	{
		slug: 'final-juice-wrld-day-2024',
		date: '2024-11-30',
		dateline: 'CHICAGO',
		headline: 'The fourth and final Juice WRLD Day celebrates *The Party Never Ends*',
		dek: 'Chicago’s United Center hosts the last edition of the annual tribute, centered on the new album and mental-health awareness.',
		category: 'Tours & Live',
		era: 'party',
		body: [
			'The fourth Juice WRLD Day took place at the United Center on November 30, 2024, the day after *The Party Never Ends* came out, and was promoted as the last. It featured a listening experience for the album alongside performances and tributes.',
			'Organizers and fans emphasized mental-health awareness — the cause behind the Live Free 999 Foundation — throughout the night.'
		],
		sources: [
			{
				outlet: 'Chicago Defender',
				title: 'Juice WRLD Day 2024: Fans celebrate his legacy while championing mental health awareness',
				url: 'https://chicagodefender.com/juice-wrld-day-2024-fans-celebrate-his-legacy-while-championing-mental-health-awareness'
			},
			{
				outlet: 'Our Generation Music',
				title: 'Juice WRLD Day 2024: The Party Never Ends',
				url: 'https://ourgenerationmusic.com/featured/juice-wrld-day-2024-the-party-never-ends'
			}
		],
		tags: ['Juice WRLD Day', 'United Center', 'Live Free 999']
	},
	{
		slug: 'fortnite-remix-the-finale-tribute',
		date: '2024-11-30',
		headline: '*Fortnite* closes Chapter 2 Remix with a Juice WRLD tribute',
		dek: 'The live *Remix: The Finale* event honors him in-game, and players who log in get a free Juice WRLD outfit.',
		category: 'Film & Media',
		era: 'party',
		body: [
			'Epic Games ended its *Fortnite* Chapter 2 Remix season on November 30, 2024, with *Remix: The Finale*, a live in-game event built as a tribute to Juice WRLD. It took place the day after *The Party Never Ends* was released.',
			'Players who logged in during a 24-hour window around the event received a free cel-shaded “Slayer Juice WRLD” outfit, putting his music in front of one of gaming’s largest audiences.'
		],
		sources: [
			{
				outlet: 'Engadget',
				title: 'Fortnite is hosting a virtual concert today in tribute to the late rapper Juice WRLD',
				url: 'https://www.engadget.com/gaming/fortnite-is-hosting-a-virtual-concert-today-in-tribute-to-the-late-rapper-juice-wrld-163812994.html'
			},
			{
				outlet: 'Dexerto',
				title: 'How to get the free Juice WRLD skin in Fortnite Chapter 2 Remix',
				url: 'https://dexerto.com/fortnite/how-to-get-free-juice-wrld-skin-in-fortnite-chapter-2-remix-2970221'
			}
		],
		tags: ['Fortnite', 'Epic Games', 'gaming']
	},
	{
		slug: 'the-party-never-ends-debuts-no-4',
		date: '2024-12-08',
		headline: '*The Party Never Ends* debuts at No. 4',
		dek: '86,000 first-week units make it his sixth top-10 album.',
		category: 'Charts & Awards',
		era: 'party',
		body: [
			'*The Party Never Ends* debuted at No. 4 on the Billboard 200 chart dated December 14, 2024, with 86,000 equivalent album units. Nearly all came from streaming — 84,000 units, or 123.43 million on-demand streams.',
			'It was his third posthumous album and sixth top-10 entry, though its opening was well below the 497,000 units *Legends Never Die* posted in 2020.'
		],
		facts: [
			{ label: 'Billboard 200', value: 'No. 4 debut' },
			{ label: 'First week', value: '86,000 units' }
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD’s final album The Party Never Ends debuts at No. 4',
				url: 'https://hypebeast.com/2024/12/juice-wrld-the-party-never-ends-no-4-debut'
			}
		],
		tags: ['The Party Never Ends', 'Billboard 200']
	},
	{
		slug: 'whoa-mind-in-awe-remix-xxxtentacion',
		date: '2025-05-30',
		headline: 'XXXTentacion and Juice WRLD’s “Whoa (Mind in Awe)” remix is released',
		dek: 'A long-rumored collaboration, built on a verse Juice recorded in December 2018, arrives with a video shot in Jamaica.',
		category: 'Releases',
		era: 'party',
		body: [
			'On May 30, 2025, the estates of XXXTentacion and Juice WRLD released a remix of XXXTentacion’s “Whoa (Mind in Awe),” a song from his 2018 posthumous album *Skins*. Juice WRLD recorded his verse in December 2018, months after XXXTentacion’s death.',
			'A music video followed a group of children in Jamaica chasing their dreams. The XXXTentacion Foundation and Juice WRLD’s 999 foundation also released a soccer kit based on the video, with a portion of proceeds supporting youth and community projects in Jamaica.'
		],
		sources: [
			{
				outlet: 'Hypebeast',
				title: 'Juice WRLD’s remix of XXXTentacion’s “whoa (mind in awe)” is coming soon',
				url: 'https://hypebeast.com/2025/5/juice-wrld-x-xxxtentacion-whoa-mind-in-awe-remix-release-info'
			},
			{
				outlet: 'Uproxx',
				title: 'XXXTentacion and Juice WRLD’s posthumous “Whoa (Mind in Awe)” remix',
				url: 'https://uproxx.com/music/xxxtentacion-juice-world-whoa-video'
			}
		],
		tags: ['XXXTentacion', 'remix', 'Jamaica']
	},
	{
		slug: 'legends-never-die-5-year-anniversary',
		date: '2025-07-11',
		headline: '*Legends Never Die* gets a fifth-anniversary edition',
		dek: 'The reissue adds “The Way,” another collaboration with XXXTentacion.',
		category: 'Releases',
		era: 'party',
		body: [
			'A fifth-anniversary edition of *Legends Never Die* was released on July 11, 2025. Its additions included “The Way,” a collaboration between Juice WRLD and XXXTentacion, which arrived weeks after the pair’s “Whoa (Mind in Awe)” remix.'
		],
		sources: [
			{
				outlet: 'Wikipedia',
				title: 'The Way (Juice Wrld and XXXTentacion song)',
				url: 'https://en.wikipedia.org/wiki/The_Way_(Juice_Wrld_and_XXXTentacion_song)'
			}
		],
		tags: ['Legends Never Die', 'XXXTentacion', 'reissue']
	},
	{
		slug: 'juice-wrld-day-paused-festival-planned',
		date: '2025-11-15',
		headline: 'Juice WRLD Day pauses for 2025 as Grade A plans an outdoor festival',
		dek: '“Big plan,” Grade A’s Pete Jideonwo tells a fan.',
		category: 'Legacy',
		era: 'party',
		body: [
			'There would be no Juice WRLD Day in 2025. Replying to a fan on X on November 15, Pete Jideonwo, partner and COO of Grade A Productions, said the event was pausing and that the company was planning an outdoor festival the following year, calling it a “big plan.”',
			'No date, location or lineup was announced at the time.'
		],
		sources: [
			{
				outlet: 'XXL',
				title: 'Juice WRLD Day 2025 won’t be happening this year',
				url: 'https://x.com/XXL/status/1990845975682752997'
			}
		],
		tags: ['Juice WRLD Day', 'Grade A', 'festival']
	},
	{
		slug: 'unreleased-songs-leak-ahead-of-deluxe',
		date: '2026-01-24',
		headline: 'About 25 unreleased Juice WRLD songs leak ahead of a planned deluxe album',
		dek: 'The leak lands weeks before a deluxe edition of *The Party Never Ends* was expected.',
		category: 'Career',
		era: 'party',
		body: [
			'Around January 24, 2026, roughly 25 unreleased Juice WRLD songs surfaced online, weeks before a planned deluxe edition of *The Party Never Ends*. His team did not immediately comment on the leaked material.',
			'Leaks had dogged his posthumous releases for years; his managers estimated in 2024 that more than 1,000 of his songs had already leaked.'
		],
		sources: [
			{
				outlet: 'HOT 97',
				title: '25 unreleased Juice WRLD songs leak ahead of new deluxe LP',
				url: 'https://www.hot97.com/news/25-unreleased-juice-wrld-songs-leak-ahead-of-new-deluxe-album/'
			},
			{
				outlet: '105.1 The Bounce',
				title: 'Over 25 unreleased Juice WRLD tracks leaked online days ago',
				url: 'https://1051thebounce.com/2026/01/29/over-25-unreleased-juice-wrld-tracks-leaked-online-days-ago/'
			}
		],
		tags: ['leaks', 'The Party Never Ends', 'deluxe']
	},
	{
		slug: 'we-dont-get-along-marshmello',
		date: '2026-03-06',
		headline: 'Marshmello and Juice WRLD reunite on “We Don’t Get Along”',
		dek: 'A song recorded in 2019 arrives with a claymation video, six years after “Come & Go.”',
		category: 'Releases',
		era: 'party',
		body: [
			'Juice WRLD and Marshmello released “We Don’t Get Along” in early March 2026. Produced by Marshmello, the song was recorded in 2019; reviewers singled out its mix of gothic, post-punk guitars and crisp trap drums under bittersweet melodies.',
			'A claymation-style music video directed by Johnny McHone accompanied the release. The pair’s earlier collaborations include “Come & Go,” which debuted at No. 2 in 2020, and 2022’s “Bye Bye.”'
		],
		sources: [
			{ outlet: 'Wikipedia', title: 'We Don’t Get Along', url: 'https://en.wikipedia.org/wiki/We_Don%27t_Get_Along' },
			{
				outlet: 'That Eric Alper',
				title: 'Juice Wrld and Marshmello reunite on “We Don’t Get Along”',
				url: 'https://www.thatericalper.com/2026/06/07/juice-wrld-and-marshmello-reunite-on-we-dont-get-along/'
			},
			{
				outlet: 'Apple Music',
				title: 'We Don’t Get Along — Single',
				url: 'https://music.apple.com/us/album/we-dont-get-along-single/1880045872'
			}
		],
		note: 'Streaming listings give the release date as March 5 or March 6, 2026.',
		tags: ['Marshmello', 'single', 'posthumous']
	},
	{
		slug: 'lil-bibby-teases-the-outsiders',
		date: '2026-07-01',
		precision: 'month',
		headline: 'Lil Bibby teases *The Outsiders*, an album first named in 2020',
		dek: 'After *The Party Never Ends* was billed as the last album, Juice WRLD’s manager posts that the long-discussed project is “coming soon.”',
		category: 'Career',
		era: 'party',
		body: [
			'In July 2026, Lil Bibby posted on Instagram that *The Outsiders* was coming soon. The title had first been revealed in May 2020 by Juice WRLD’s girlfriend, Ally Lotti, as an album he was working on before his death; his team released *Legends Never Die* first instead.',
			'The tease surprised fans, because *The Party Never Ends* had been presented as his final album. No release date or tracklist was announced, and some who had worked with him have said many songs meant for it were never finished.',
			'Grade A had already set aside the annual Juice WRLD Day in favor of plans for a festival, fueling fan speculation that the two were connected.'
		],
		sources: [
			{
				outlet: 'Revolt',
				title: 'Juice WRLD’s girlfriend reveals title of his upcoming posthumous album',
				url: 'https://www.revolt.tv/article/2020-05-04/77144/juice-wrlds-girlfriend-reveals-title-of-his-upcoming-posthumous-album'
			},
			{
				outlet: 'RapTV',
				title: 'Lil Bibby teases “The Outsiders”',
				url: 'https://x.com/Rap/status/2079947375410340268'
			},
			{ outlet: 'Wikipedia', title: 'The Party Never Ends', url: 'https://en.wikipedia.org/wiki/The_Party_Never_Ends' }
		],
		note: 'Reports differ on whether Bibby’s post went up on July 18 or July 24, 2026. As of this archive’s last update, no release date had been announced.',
		tags: ['The Outsiders', 'Lil Bibby', 'vault']
	}
];
