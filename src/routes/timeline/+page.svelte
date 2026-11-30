<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { formatDayLabel, inline } from '$lib/format';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<SEO
	title="Timeline"
	description="A chronological timeline of Juice WRLD’s life, career and legacy, from 1998 to today."
/>

<div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
	<header class="max-w-3xl">
		<p class="kicker text-accent">Timeline</p>
		<h1 class="display mt-3 text-4xl font-medium sm:text-5xl">From Homewood to forever</h1>
		<p class="mt-4 text-lg text-muted">The whole story at a glance, oldest first. Select any moment to read the full report.</p>
	</header>

	<nav class="mt-8 flex flex-wrap gap-2" aria-label="Jump to era">
		{#each data.eras as era}
			<a href={`#${era.id}`} class="chip" style={`--era: var(--era-${era.id})`}>
				<span class="bg-era h-2 w-2 rounded-full" aria-hidden="true" />{era.name}
			</a>
		{/each}
	</nav>

	<div class="mt-14 space-y-20">
		{#each data.eras as era, i (era.id)}
			<section id={era.id} class="scroll-mt-24" style={`--era: var(--era-${era.id})`} aria-labelledby={`${era.id}-title`}>
				<div class="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-12">
					<div class="md:sticky md:top-24 md:self-start">
						<p class="display text-era text-sm font-semibold tabular-nums">Chapter 0{i + 1} · {era.span}</p>
						<h2 id={`${era.id}-title`} class="display mt-2 text-3xl font-medium leading-tight">{era.name}</h2>
						<p class="mt-3 text-sm leading-relaxed text-muted">{era.blurb}</p>
					</div>

					<ol class="relative border-l border-line pl-6 sm:pl-10">
						{#each era.years as group (group.year)}
							<li class="pb-10 last:pb-0">
								<p class="display -ml-6 mb-4 flex items-center gap-3 text-2xl font-medium tabular-nums text-ink sm:-ml-10">
									<span class="bg-era -ml-[5px] h-2.5 w-2.5 rounded-full ring-4 ring-bg" aria-hidden="true" />
									<span class="pl-3 sm:pl-6">{group.year}</span>
								</p>
								<ol class="space-y-1">
									{#each group.stories as story (story.slug)}
										<li>
											<a
												href={`/news/${story.slug}`}
												class="group grid grid-cols-[3.75rem_1fr] gap-3 rounded-xl px-3 py-3 transition hover:bg-raised/70 sm:grid-cols-[4.5rem_1fr]"
											>
												<time datetime={story.date} class="pt-0.5 text-sm tabular-nums text-faint">{formatDayLabel(story)}</time>
												<span class="min-w-0">
													<span class="block font-medium leading-snug text-ink group-hover:text-accent">{@html inline(story.headline)}</span>
													<span class="mt-0.5 block text-xs uppercase tracking-wider text-faint">{story.category}</span>
												</span>
											</a>
										</li>
									{/each}
								</ol>
							</li>
						{/each}
					</ol>
				</div>
			</section>
		{/each}
	</div>
</div>
