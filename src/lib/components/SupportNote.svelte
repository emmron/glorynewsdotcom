<script lang="ts">
	import { supportResources } from '$lib/site';

	export let compact = false;
</script>

<aside
	class={`rounded-2xl border border-line bg-raised/60 ${compact ? 'p-5' : 'p-6 sm:p-8'}`}
	aria-label="Support resources"
>
	<p class="kicker mb-3 text-accent">If you’re struggling</p>
	<p class={`text-ink ${compact ? 'text-[0.9375rem]' : 'text-base sm:text-lg'} leading-relaxed`}>
		Juice WRLD wrote openly about addiction, anxiety and depression. If any of that is close to home, you don’t have
		to deal with it alone.
	</p>
	<ul class="mt-4 grid gap-3 sm:grid-cols-3">
		{#each supportResources as resource}
			<li>
				<a
					href={resource.url}
					target="_blank"
					rel="noopener noreferrer"
					class="block h-full rounded-xl border border-line bg-surface p-4 transition hover:border-accent/60"
				>
					<span class="block text-sm font-semibold text-ink">{resource.name}</span>
					<span class="mt-1 block text-sm leading-snug text-muted">{resource.detail}</span>
				</a>
			</li>
		{/each}
	</ul>
</aside>
