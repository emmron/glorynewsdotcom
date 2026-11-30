<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/stores';
	import SEO from '$lib/components/SEO.svelte';
	import StoryRow from '$lib/components/StoryRow.svelte';
	import ArchiveFilters from '$lib/components/ArchiveFilters.svelte';
	import { eraById } from '$lib/data/eras';
	import type { EraId } from '$lib/data/types';
	import type { PageData } from './$types';

	export let data: PageData;

	$: f = data.filters;
	$: activeCategory = data.categories.find((c) => c.slug === f.category);
	$: activeEra = f.era ? eraById.get(f.era as EraId) : undefined;
	$: hasFilters = Boolean(f.q || f.year || f.category || f.era);

	/** Build an archive URL from the current filters with some keys changed. */
	function hrefWith(changes: Record<string, string | number | null>): string {
		const params = new URLSearchParams($page.url.searchParams);
		for (const [key, value] of Object.entries(changes)) {
			if (value === null || value === '' || (key === 'order' && value === 'newest')) params.delete(key);
			else params.set(key, String(value));
		}
		const qs = params.toString();
		return qs ? `/news?${qs}` : '/news';
	}

	let query = data.filters.q;
	let timer: ReturnType<typeof setTimeout>;

	// Keep the box in sync when filters change via links (e.g. "Clear"), but never while the user is typing.
	afterNavigate(() => {
		if (document.activeElement?.id !== 'archive-search') query = data.filters.q;
	});
	function onInput() {
		clearTimeout(timer);
		timer = setTimeout(() => {
			goto(hrefWith({ q: query.trim() || null }), { keepFocus: true, noScroll: true, replaceState: true });
		}, 250);
	}

	$: summary = [
		f.q && `matching “${f.q}”`,
		activeCategory && `in ${activeCategory.name}`,
		activeEra && `from ${activeEra.name}`,
		f.year && `from ${f.year}`
	]
		.filter(Boolean)
		.join(' ');
</script>

<SEO
	title={hasFilters ? `Archive ${summary}` : 'The archive'}
	description="Search and browse every story in the Juice WRLD news archive by year, era and topic."
	noindex={hasFilters}
/>

<div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
	<header class="max-w-3xl">
		<p class="kicker text-accent">Archive</p>
		<h1 class="display mt-3 text-4xl font-medium sm:text-5xl">Every story, in order</h1>
		<p class="mt-4 text-lg text-muted">
			{data.total} stories from {data.years[data.years.length - 1]} to {data.years[0]}. Search, or narrow by era, topic or
			year.
		</p>
	</header>

	<form id="search" action="/news" method="GET" class="mt-8 max-w-3xl" role="search" on:submit|preventDefault={onInput}>
		<label for="archive-search" class="sr-only">Search the archive</label>
		<div class="relative">
			<svg class="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
				<circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
			</svg>
			<input
				id="archive-search"
				name="q"
				type="search"
				bind:value={query}
				on:input={onInput}
				placeholder="Search headlines, songs, people…"
				autocomplete="off"
				class="w-full rounded-full border border-line bg-surface py-3.5 pl-14 pr-5 text-base text-ink placeholder:text-faint focus:border-accent focus:outline-none"
			/>
		</div>
		{#if f.year}<input type="hidden" name="year" value={f.year} />{/if}
		{#if f.category}<input type="hidden" name="category" value={f.category} />{/if}
		{#if f.era}<input type="hidden" name="era" value={f.era} />{/if}
		{#if f.order === 'oldest'}<input type="hidden" name="order" value="oldest" />{/if}
	</form>

	<div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
		<!-- Filters -->
		<aside class="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pb-4" aria-label="Filters">
			<details class="group rounded-2xl border border-line p-4 lg:hidden" open={hasFilters}>
				<summary class="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink">
					Filters{hasFilters ? ' · on' : ''}
					<svg class="h-4 w-4 transition group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
				</summary>
				<div class="mt-5">
					<ArchiveFilters filters={f} categories={data.categories} years={data.years} {hrefWith} />
				</div>
			</details>
			<div class="hidden lg:block">
				<ArchiveFilters filters={f} categories={data.categories} years={data.years} {hrefWith} />
			</div>
		</aside>

		<!-- Results -->
		<section aria-live="polite" aria-labelledby="results-heading">
			<div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
				<h2 id="results-heading" class="text-sm text-muted">
					<span class="font-semibold text-ink">{data.count}</span>
					{data.count === 1 ? 'story' : 'stories'}{summary ? ` ${summary}` : ''}
					{#if hasFilters}
						<a href="/news" class="link-underline ml-2 text-ink">Clear</a>
					{/if}
				</h2>
				<div class="flex rounded-full border border-line p-0.5 text-sm" role="group" aria-label="Sort order">
					<a href={hrefWith({ order: 'newest' })} aria-current={f.order === 'newest'} class="rounded-full px-3 py-1 text-muted aria-[current=true]:bg-ink aria-[current=true]:text-bg">Newest</a>
					<a href={hrefWith({ order: 'oldest' })} aria-current={f.order === 'oldest'} class="rounded-full px-3 py-1 text-muted aria-[current=true]:bg-ink aria-[current=true]:text-bg">Oldest</a>
				</div>
			</div>

			{#if data.groups.length}
				{#each data.groups as group (group.year)}
					<div class="mt-10 first:mt-8">
						<h3 class="display text-5xl font-medium tabular-nums text-ink/90 sm:text-6xl">{group.year}</h3>
						<div class="mt-4">
							{#each group.stories as story (story.slug)}
								<StoryRow {story} />
							{/each}
						</div>
					</div>
				{/each}
			{:else}
				<div class="py-20 text-center">
					<p class="display text-2xl">No stories match.</p>
					<p class="mt-2 text-muted">Try a different search or <a href="/news" class="link-underline text-ink">clear the filters</a>.</p>
				</div>
			{/if}
		</section>
	</div>
</div>
