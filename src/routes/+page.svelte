<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import StoryCard from '$lib/components/StoryCard.svelte';
	import SupportNote from '$lib/components/SupportNote.svelte';
	import EraTag from '$lib/components/EraTag.svelte';
	import { eras } from '$lib/data/eras';
	import { formatDate, inline } from '$lib/format';
	import type { PageData } from './$types';

	export let data: PageData;

	const countFor = (id: string) => data.eraCounts.find((e) => e.id === id)?.count ?? 0;

	const offsetLabel = (offset: number) => {
		if (offset === 0) return 'Today';
		if (offset === 1) return 'Tomorrow';
		if (offset === -1) return 'Yesterday';
		return offset > 0 ? `In ${offset} days` : `${-offset} days ago`;
	};

	const stats = [
		{ value: String(data.stats.stories), label: 'sourced stories' },
		{ value: `${data.stats.first}–${String(data.stats.last).slice(2)}`, label: 'years covered' },
		{ value: String(data.stats.numberOneAlbums), label: data.stats.numberOneAlbums === 1 ? 'No. 1 album' : 'No. 1 albums' },
		{ value: String(data.stats.diamondSingles), label: data.stats.diamondSingles === 1 ? 'Diamond single' : 'Diamond singles' }
	];
</script>

<SEO />

<!-- Hero -->
<section class="relative overflow-hidden border-b border-line">
	<div
		class="pointer-events-none absolute inset-0"
		aria-hidden="true"
		style="background: radial-gradient(60rem 30rem at 85% -10%, rgb(var(--accent) / 0.14), transparent 60%), radial-gradient(40rem 24rem at -10% 110%, rgb(var(--era-breakout) / 0.08), transparent 60%);"
	/>
	<div
		class="display pointer-events-none absolute -right-6 bottom-0 select-none text-[13rem] font-semibold leading-[0.8] text-ink/[0.035] sm:text-[20rem] lg:text-[26rem]"
		aria-hidden="true"
	>
		999
	</div>

	<div class="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-24">
		<div>
			<p class="kicker text-accent">The Juice WRLD news archive</p>
			<h1 class="display mt-5 text-[2.6rem] font-medium leading-[1.04] sm:text-6xl lg:text-[4.25rem]">
				Every headline in the life and legacy of Juice WRLD.
			</h1>
			<p class="mt-6 max-w-xl text-lg leading-relaxed text-muted">
				From SoundCloud uploads in Chicago’s South Suburbs to No. 1 albums, a sudden loss at 21, and the music and
				tributes that followed — every story sourced and set in order.
			</p>

			<form action="/news" method="GET" class="mt-8 flex max-w-xl gap-2" role="search">
				<label for="home-search" class="sr-only">Search the archive</label>
				<input
					id="home-search"
					name="q"
					type="search"
					placeholder="Search — try “Lucid Dreams” or “Fortnite”"
					class="w-full min-w-0 flex-1 rounded-full border border-line bg-surface px-5 py-3 text-base text-ink placeholder:text-faint focus:border-accent focus:outline-none"
				/>
				<button type="submit" class="shrink-0 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition hover:bg-accent hover:text-accent-ink">
					Search
				</button>
			</form>

			<dl class="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
				{#each stats as stat}
					<div>
						<dt class="sr-only">{stat.label}</dt>
						<dd>
							<span class="display block text-3xl font-medium tabular-nums text-ink">{stat.value}</span>
							<span class="mt-1 block text-sm text-muted">{stat.label}</span>
						</dd>
					</div>
				{/each}
			</dl>
		</div>

		<aside class="self-start rounded-3xl border border-line bg-surface/80 p-6 shadow-[0_1px_0_rgb(var(--line))] backdrop-blur sm:p-8" aria-labelledby="this-week">
			<p id="this-week" class="kicker text-muted">This week in Juice WRLD history</p>
			{#if data.thisWeek.length}
				<ol class="mt-5 divide-y divide-line">
					{#each data.thisWeek as story}
						<li class="group relative py-4 first:pt-0 last:pb-0">
							<p class="text-sm text-faint">
								<span class="font-medium text-accent">{offsetLabel(story.offset)}</span>
								<span aria-hidden="true"> · </span>
								<time datetime={story.date}>{formatDate(story)}</time>
								<span aria-hidden="true"> · </span>{story.yearsAgo} {story.yearsAgo === 1 ? 'year' : 'years'}
							</p>
							<h2 class="display mt-1.5 text-lg leading-snug text-ink">
								<a href={`/news/${story.slug}`} class="after:absolute after:inset-0 group-hover:text-accent">
									{@html inline(story.headline)}
								</a>
							</h2>
						</li>
					{/each}
				</ol>
			{:else if data.upcoming}
				<p class="mt-5 text-muted">Nothing in the archive falls this week. Coming up next:</p>
				<div class="group relative mt-4">
					<p class="text-sm text-faint">
						<span class="font-medium text-accent">{offsetLabel(data.upcoming.offset)}</span>
						<span aria-hidden="true"> · </span><time datetime={data.upcoming.date}>{formatDate(data.upcoming)}</time>
					</p>
					<h2 class="display mt-1.5 text-lg leading-snug text-ink">
						<a href={`/news/${data.upcoming.slug}`} class="after:absolute after:inset-0 group-hover:text-accent">
							{@html inline(data.upcoming.headline)}
						</a>
					</h2>
				</div>
			{/if}
			<a href="/timeline" class="mt-6 inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent">
				See the full timeline <span aria-hidden="true">→</span>
			</a>
		</aside>
	</div>
</section>

<!-- Latest -->
<section class="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20" aria-labelledby="latest">
	<div class="flex items-end justify-between gap-4">
		<div>
			<p class="kicker text-muted">Most recent</p>
			<h2 id="latest" class="display mt-2 text-3xl font-medium sm:text-4xl">Latest in the archive</h2>
		</div>
		<a href="/news" class="hidden shrink-0 text-sm font-medium text-ink hover:text-accent sm:inline">All {data.stats.stories} stories →</a>
	</div>
	<div class="mt-8 grid gap-4 md:grid-cols-3">
		{#each data.latest as story}
			<StoryCard {story} />
		{/each}
	</div>
	<a href="/news" class="mt-6 inline-block text-sm font-medium text-ink hover:text-accent sm:hidden">All {data.stats.stories} stories →</a>
</section>

<!-- Eras -->
<section class="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24" aria-labelledby="eras">
	<p class="kicker text-muted">Browse by era</p>
	<h2 id="eras" class="display mt-2 text-3xl font-medium sm:text-4xl">Five chapters</h2>
	<ol class="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
		{#each eras as era, i}
			<li class="group relative flex flex-col bg-surface p-6 transition hover:bg-raised/60" style={`--era: var(--era-${era.id})`}>
				<div class="flex items-center justify-between">
					<span class="display text-era text-sm font-semibold tabular-nums">0{i + 1}</span>
					<span class="text-sm tabular-nums text-faint">{era.span}</span>
				</div>
				<h3 class="display mt-6 text-xl leading-tight">
					<a href={`/news?era=${era.id}`} class="after:absolute after:inset-0 group-hover:text-accent">{era.name}</a>
				</h3>
				<p class="mt-3 text-sm leading-relaxed text-muted">{era.blurb}</p>
				<p class="mt-auto pt-6 text-sm text-faint">{countFor(era.id)} stories</p>
				<div class="bg-era absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
			</li>
		{/each}
	</ol>
</section>

<!-- Essentials -->
<section class="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24" aria-labelledby="essentials">
	<div class="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
		<div>
			<p class="kicker text-muted">Start here</p>
			<h2 id="essentials" class="display mt-2 text-3xl font-medium sm:text-4xl">Essential reading</h2>
			<p class="mt-4 max-w-sm leading-relaxed text-muted">
				The stories that define the arc — from the breakout single to the records set after his death.
			</p>
		</div>
		<ol class="divide-y divide-line border-y border-line">
			{#each data.essentials as story, i}
				<li class="group relative grid grid-cols-[2.5rem_1fr] gap-4 py-5 sm:grid-cols-[3.5rem_1fr]">
					<span class="display pt-0.5 text-2xl font-medium tabular-nums text-faint group-hover:text-accent">{String(i + 1).padStart(2, '0')}</span>
					<div class="min-w-0">
						<h3 class="display text-xl leading-snug sm:text-2xl">
							<a href={`/news/${story.slug}`} class="after:absolute after:inset-0 group-hover:text-accent">
								{@html inline(story.headline)}
							</a>
						</h3>
						<p class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-faint">
							<time datetime={story.date}>{formatDate(story)}</time>
							<EraTag era={story.era} />
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24">
	<SupportNote />
</section>
