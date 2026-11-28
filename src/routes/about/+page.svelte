<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import SupportNote from '$lib/components/SupportNote.svelte';
	import { site } from '$lib/site';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<SEO title="About" description={`About ${site.name}: how the archive is written and sourced, and what it covers.`} />

<div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
	<div class="max-w-prose">
		<p class="kicker text-accent">About</p>
		<h1 class="display mt-3 text-4xl font-medium sm:text-5xl">About the archive</h1>

		<div class="story-body mt-10">
			<p>
				{site.name} is a fan-made record of the news in the life and legacy of Juice WRLD — Jarad Anthony Higgins, born
				in Chicago on December 2, 1998, who died on December 8, 2019, at 21. It collects {data.count} stories, from his first
				SoundCloud uploads to the posthumous albums, awards and tributes that followed.
			</p>
			<p>
				The name comes from 999, the symbol he made his own: the idea of taking something negative and turning it into
				something positive.
			</p>
		</div>

		<h2 class="display mb-4 mt-12 text-2xl font-medium">How it’s written</h2>
		<div class="story-body">
			<p>
				Every story is an original summary of contemporaneous reporting, and every story links to its sources — {data.outletCount}
				outlets in all, from Billboard and Rolling Stone to Chicago’s local news. Chart figures are the ones reported at the
				time, usually Billboard’s.
			</p>
			<p>
				When reports conflict on a detail, the story says so in an editor’s note rather than picking one silently. Dates
				that are only known to the month or year are shown that way. Rumors and leaks are covered only when they became news
				in their own right.
			</p>
			<p>
				The archive is current through <a href={`/news/${data.latest.slug}`} class="link-underline">{data.latest.date}</a>.
				Corrections are welcome.
			</p>
		</div>

		<h2 class="display mb-4 mt-12 text-2xl font-medium">What it isn’t</h2>
		<div class="story-body">
			<p>
				This is an unofficial archive. It is not affiliated with or endorsed by Juice WRLD’s estate, Grade A Productions,
				Interscope Records or any artist mentioned. It hosts no album artwork, photographs, lyrics or audio; all
				trademarks belong to their owners. For his music, go to official streaming services.
			</p>
		</div>
	</div>

	<div class="mt-14">
		<SupportNote />
	</div>
</div>
