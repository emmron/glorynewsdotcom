<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import EraTag from '$lib/components/EraTag.svelte';
	import StoryCard from '$lib/components/StoryCard.svelte';
	import SupportNote from '$lib/components/SupportNote.svelte';
	import { eraById } from '$lib/data/eras';
	import { formatDate, inline, plain, slugify } from '$lib/format';
	import type { PageData } from './$types';

	export let data: PageData;

	$: story = data.story;
	$: era = eraById.get(story.era);
</script>

<SEO
	title={plain(story.headline)}
	description={plain(story.dek)}
	type="article"
	publishedTime={story.date}
	tags={story.tags ?? []}
/>

<article class="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14" style={`--era: var(--era-${story.era})`}>
	<nav class="text-sm text-faint" aria-label="Breadcrumb">
		<a href="/news" class="hover:text-ink">Archive</a>
		<span aria-hidden="true" class="mx-2">/</span>
		<a href={`/news?year=${data.year}`} class="tabular-nums hover:text-ink">{data.year}</a>
	</nav>

	<header class="mt-8 max-w-4xl">
		<div class="kicker flex flex-wrap items-center gap-x-4 gap-y-2 text-muted">
			<a href={`/news?category=${slugify(story.category)}`} class="text-era hover:underline">{story.category}</a>
			<span class="font-normal normal-case tracking-normal"><EraTag era={story.era} link /></span>
		</div>
		<h1 class="display mt-5 text-[2.25rem] font-medium leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
			{@html inline(story.headline)}
		</h1>
		<p class="mt-6 max-w-3xl text-xl leading-relaxed text-muted sm:text-[1.375rem]">{@html inline(story.dek)}</p>
		<div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-4 text-sm text-muted">
			<time datetime={story.date} class="font-medium text-ink">{formatDate(story)}</time>
			<span>{data.minutes} min read</span>
			<span>{story.sources.length} {story.sources.length === 1 ? 'source' : 'sources'}</span>
		</div>
	</header>

	<div class="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
		<div class="min-w-0 max-w-prose">
			<div class="story-body">
				{#each story.body as paragraph, i}
					<p>
						{#if i === 0 && story.dateline}<span class="kicker mr-1 text-[0.8125rem] text-ink">{story.dateline} —</span>{/if}
						{@html inline(paragraph)}
					</p>
				{/each}
			</div>

			{#if story.note}
				<div class="mb-8 rounded-xl border-l-2 border-era bg-raised/60 px-5 py-4 text-[0.9375rem] leading-relaxed text-muted">
					<span class="font-semibold text-ink">Editor’s note:</span>
					{@html inline(story.note)}
				</div>
			{/if}

			{#if story.sensitive}
				<div class="mb-10"><SupportNote compact /></div>
			{/if}

			<section aria-labelledby="sources" class="border-t border-line pt-8">
				<h2 id="sources" class="kicker text-faint">Sources</h2>
				<ol class="mt-4 space-y-3">
					{#each story.sources as source}
						<li class="text-[0.9375rem] leading-snug">
							<a href={source.url} target="_blank" rel="noopener noreferrer" class="group inline">
								<span class="font-semibold text-ink">{source.outlet}</span>
								<span class="text-muted group-hover:text-ink group-hover:underline">— {source.title}</span>
								<span class="sr-only">(opens in a new tab)</span>
								<svg class="ml-0.5 inline h-3.5 w-3.5 text-faint" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
							</a>
						</li>
					{/each}
				</ol>
			</section>
		</div>

		<aside class="space-y-8 lg:sticky lg:top-24 lg:self-start">
			{#if story.facts?.length}
				<div class="rounded-2xl border border-line bg-surface p-6">
					<div class="bg-era mb-4 h-1 w-8 rounded-full" aria-hidden="true" />
					<h2 class="kicker text-faint">Key facts</h2>
					<dl class="mt-4 space-y-4">
						{#each story.facts as fact}
							<div>
								<dt class="text-xs uppercase tracking-wider text-faint">{fact.label}</dt>
								<dd class="mt-1 text-[0.9375rem] leading-snug text-ink">{@html inline(fact.value)}</dd>
							</div>
						{/each}
					</dl>
				</div>
			{/if}

			{#if era}
				<div class="rounded-2xl border border-line p-6">
					<h2 class="kicker text-faint">Part of</h2>
					<p class="display mt-3 text-xl text-ink">
						<a href={`/news?era=${era.id}`} class="hover:text-accent">{era.name}</a>
					</p>
					<p class="mt-1 text-sm tabular-nums text-faint">{era.span}</p>
					<p class="mt-3 text-sm leading-relaxed text-muted">{era.blurb}</p>
				</div>
			{/if}

			{#if story.tags?.length}
				<div>
					<h2 class="kicker text-faint">Search related</h2>
					<div class="mt-3 flex flex-wrap gap-2">
						{#each story.tags as tag}
							<a href={`/news?q=${encodeURIComponent(tag)}`} class="chip">{tag}</a>
						{/each}
					</div>
				</div>
			{/if}
		</aside>
	</div>

	<nav class="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="Chronology">
		{#if data.older}
			<a href={`/news/${data.older.slug}`} class="group rounded-2xl border border-line p-5 transition hover:border-ink/25">
				<span class="text-sm text-faint">← Earlier · {formatDate(data.older)}</span>
				<span class="display mt-2 block text-lg leading-snug text-ink group-hover:text-accent">{@html inline(data.older.headline)}</span>
			</a>
		{:else}
			<span />
		{/if}
		{#if data.newer}
			<a href={`/news/${data.newer.slug}`} class="group rounded-2xl border border-line p-5 text-right transition hover:border-ink/25">
				<span class="text-sm text-faint">Later · {formatDate(data.newer)} →</span>
				<span class="display mt-2 block text-lg leading-snug text-ink group-hover:text-accent">{@html inline(data.newer.headline)}</span>
			</a>
		{/if}
	</nav>
</article>

{#if data.related.length}
	<section class="mx-auto max-w-6xl px-4 pt-16 sm:px-6" aria-labelledby="related">
		<h2 id="related" class="display text-2xl font-medium sm:text-3xl">Related stories</h2>
		<div class="mt-6 grid gap-4 md:grid-cols-3">
			{#each data.related as rel (rel.slug)}
				<StoryCard story={rel} />
			{/each}
		</div>
	</section>
{/if}
