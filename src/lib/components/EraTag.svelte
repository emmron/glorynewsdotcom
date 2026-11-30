<script lang="ts">
	import { eraById } from '$lib/data/eras';
	import type { EraId } from '$lib/data/types';

	export let era: EraId;
	export let link = false;

	$: info = eraById.get(era);
</script>

{#if info}
	{#if link}
		<a
			href={`/news?era=${era}`}
			class="inline-flex items-center gap-1.5 text-muted transition hover:text-ink"
			style={`--era: var(--era-${era})`}
		>
			<span class="bg-era h-1.5 w-1.5 rounded-full" aria-hidden="true" />
			{info.name}
		</a>
	{:else}
		<span class="inline-flex items-center gap-1.5" style={`--era: var(--era-${era})`}>
			<span class="bg-era h-1.5 w-1.5 rounded-full" aria-hidden="true" />
			{info.name}
		</span>
	{/if}
{/if}
