<script lang="ts">
	import { formatDate, inline, type StorySummary } from '$lib/format';
	import EraTag from './EraTag.svelte';

	export let story: StorySummary;
</script>

<article
	class="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-ink/25"
	style={`--era: var(--era-${story.era})`}
>
	<div class="bg-era mb-5 h-1 w-10 rounded-full" aria-hidden="true" />
	<div class="kicker mb-3 text-muted">{story.category}</div>
	<h3 class="display text-xl leading-snug text-ink sm:text-[1.375rem]">
		<a href={`/news/${story.slug}`} class="after:absolute after:inset-0 after:rounded-2xl group-hover:text-accent">
			{@html inline(story.headline)}
		</a>
	</h3>
	<p class="mt-3 text-[0.9375rem] leading-relaxed text-muted">{@html inline(story.dek)}</p>
	<div class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6 text-sm text-faint">
		<time datetime={story.date}>{formatDate(story)}</time>
		<EraTag era={story.era} />
	</div>
</article>
