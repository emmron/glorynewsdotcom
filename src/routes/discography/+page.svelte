<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import EraTag from '$lib/components/EraTag.svelte';
	import { formatDate } from '$lib/format';
	import type { PageData } from './$types';

	export let data: PageData;

	const formatTrack = (track: string) => {
		const [title, credit] = track.split(' — ');
		return credit ? `“${title}” (${credit})` : `“${title}”`;
	};
</script>

<SEO
	title="Discography"
	description="Juice WRLD’s albums, EPs and mixtapes with release dates, Billboard 200 debuts and first-week numbers, plus his biggest Hot 100 hits."
/>

<div class="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
	<header class="max-w-3xl">
		<p class="kicker text-accent">Discography</p>
		<h1 class="display mt-3 text-4xl font-medium sm:text-5xl">The records</h1>
		<p class="mt-4 text-lg text-muted">
			Major projects released in his lifetime and after, with Billboard 200 debuts and first-week units as reported at
			the time.
		</p>
	</header>

	<ol class="mt-12 grid gap-5 md:grid-cols-2">
		{#each data.projects as project (project.slug)}
			<li
				class="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface sm:flex-row"
				style={`--era: var(--era-${project.era})`}
			>
				<!-- Typographic cover: no album art is reproduced here. -->
				<div
					class="relative flex aspect-[2/1] shrink-0 flex-col justify-between overflow-hidden p-5 sm:aspect-square sm:w-44"
					style="background: linear-gradient(150deg, rgb(var(--era) / 0.28), rgb(var(--era) / 0.06) 70%), rgb(var(--raised));"
					aria-hidden="true"
				>
					<span class="flex items-start justify-between gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink/70">
						<span>{project.type}{project.posthumous ? ' · Posthumous' : ''}</span>
						<span class="text-era tabular-nums">{project.date.slice(0, 4)}</span>
					</span>
					<span class="display text-2xl font-semibold leading-[1.05] text-ink">{project.title}</span>
				</div>

				<div class="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
					<h2 class="display text-xl font-medium leading-tight">
						{project.title}{#if project.with}<span class="text-muted">{` with ${project.with}`}</span>{/if}
					</h2>
					<p class="mt-1 text-sm text-muted">
						{project.type} · <time datetime={project.date}>{formatDate(project)}</time>
					</p>

					<dl class="mt-4 grid grid-cols-2 gap-3 text-sm">
						{#if project.debut}
							<div>
								<dt class="text-xs uppercase tracking-wider text-faint">Billboard 200</dt>
								<dd class="mt-0.5 font-semibold text-ink">No. {project.debut.position} debut</dd>
							</div>
							{#if project.debut.units}
								<div>
									<dt class="text-xs uppercase tracking-wider text-faint">First week</dt>
									<dd class="mt-0.5 font-semibold tabular-nums text-ink">{project.debut.units} units</dd>
								</div>
							{/if}
						{/if}
						<div class="col-span-2">
							<dt class="text-xs uppercase tracking-wider text-faint">Key tracks</dt>
							<dd class="mt-0.5 text-ink">{project.tracks.map(formatTrack).join(', ')}</dd>
						</div>
					</dl>

					{#if project.chartNote}
						<p class="mt-3 text-sm text-muted">{project.chartNote}</p>
					{/if}

					<div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 text-sm">
						<EraTag era={project.era} link />
						{#if project.storySlug}
							<a href={`/news/${project.storySlug}`} class="font-medium text-ink hover:text-accent">Read the story →</a>
						{/if}
					</div>
				</div>
			</li>
		{/each}
	</ol>

	<section class="mt-20" aria-labelledby="hits">
		<h2 id="hits" class="display text-3xl font-medium sm:text-4xl">Biggest Hot 100 hits</h2>
		<p class="mt-3 max-w-2xl text-muted">Peak positions on the Billboard Hot 100.</p>

		<div class="mt-8 overflow-hidden rounded-2xl border border-line">
			<div class="hidden grid-cols-[4rem_1fr_5rem_1fr] gap-4 border-b border-line bg-raised/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-faint sm:grid" aria-hidden="true">
				<span>Peak</span><span>Song</span><span>Year</span><span>Note</span>
			</div>
			<ol class="divide-y divide-line">
				{#each data.singles as single}
					<li class="group relative grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[4rem_1fr_5rem_1fr] sm:items-center">
						<span class="display row-span-2 text-2xl font-medium tabular-nums text-ink sm:row-span-1">{single.hot100Peak}</span>
						<span class="min-w-0">
							{#if single.storySlug}
								<a href={`/news/${single.storySlug}`} class="font-semibold text-ink after:absolute after:inset-0 group-hover:text-accent">“{single.title}”</a>
							{:else}
								<span class="font-semibold text-ink">“{single.title}”</span>
							{/if}
							<span class="block text-sm text-muted">{single.credit}</span>
						</span>
						<span class="col-start-2 text-sm tabular-nums text-faint sm:col-start-auto">
							{single.year}{#if single.note}<span class="sm:hidden"> · {single.note}</span>{/if}
						</span>
						<span class="hidden text-sm text-muted sm:block">{single.note ?? ''}</span>
					</li>
				{/each}
			</ol>
		</div>
	</section>
</div>
