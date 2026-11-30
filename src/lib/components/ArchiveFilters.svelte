<script lang="ts">
	import { eras } from '$lib/data/eras';

	export let filters: { year: number | null; category: string | null; era: string | null };
	export let categories: { name: string; slug: string }[];
	export let years: number[];
	export let hrefWith: (changes: Record<string, string | number | null>) => string;

	const rowClass =
		'flex items-baseline gap-2.5 rounded-lg px-3 py-2 text-sm text-muted hover:bg-raised hover:text-ink aria-[current=true]:bg-raised aria-[current=true]:font-semibold aria-[current=true]:text-ink';
</script>

<div class="space-y-8">
	<div>
		<p class="kicker mb-3 text-faint">Era</p>
		<ul class="space-y-1">
			<li>
				<a href={hrefWith({ era: null })} aria-current={!filters.era} class={rowClass}>All eras</a>
			</li>
			{#each eras as era}
				<li style={`--era: var(--era-${era.id})`}>
					<a href={hrefWith({ era: era.id })} aria-current={filters.era === era.id} class={rowClass}>
						<span class="bg-era h-2 w-2 shrink-0 translate-y-[-1px] rounded-full" aria-hidden="true" />
						<span class="min-w-0 flex-1 leading-snug">{era.name}</span>
						<span class="shrink-0 text-xs tabular-nums text-faint">{era.span}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>

	<div>
		<p class="kicker mb-3 text-faint">Topic</p>
		<div class="flex flex-wrap gap-2">
			<a href={hrefWith({ category: null })} class="chip" aria-current={!filters.category}>All</a>
			{#each categories as category}
				<a href={hrefWith({ category: category.slug })} class="chip" aria-current={filters.category === category.slug}>
					{category.name}
				</a>
			{/each}
		</div>
	</div>

	<div>
		<p class="kicker mb-3 text-faint">Year</p>
		<div class="flex flex-wrap gap-2">
			<a href={hrefWith({ year: null })} class="chip" aria-current={!filters.year}>All</a>
			{#each years as year}
				<a href={hrefWith({ year })} class="chip tabular-nums" aria-current={filters.year === year}>{year}</a>
			{/each}
		</div>
	</div>
</div>
