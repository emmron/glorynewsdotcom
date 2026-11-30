<script lang="ts">
	import { formatDayLabel, inline, type StorySummary } from '$lib/format';
	import EraTag from './EraTag.svelte';

	export let story: StorySummary;
	/** Show the full date instead of the short day label (when not grouped by year). */
	export let dateLabel = '';
</script>

<article class="group relative grid grid-cols-[4.25rem_1fr] gap-x-4 border-t border-line py-6 sm:grid-cols-[6rem_1fr] sm:gap-x-8">
	<div class="pt-1 text-sm tabular-nums text-faint">
		<time datetime={story.date}>{dateLabel || formatDayLabel(story)}</time>
	</div>
	<div class="min-w-0">
		<div class="kicker mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
			<span>{story.category}</span>
			<span class="font-normal normal-case tracking-normal"><EraTag era={story.era} /></span>
		</div>
		<h3 class="display text-xl leading-snug text-ink sm:text-2xl">
			<a href={`/news/${story.slug}`} class="after:absolute after:inset-0 group-hover:text-accent">
				{@html inline(story.headline)}
			</a>
		</h3>
		<p class="mt-2 max-w-prose text-[0.9375rem] leading-relaxed text-muted">{@html inline(story.dek)}</p>
	</div>
</article>
