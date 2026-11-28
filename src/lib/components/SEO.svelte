<script lang="ts">
	import { page } from '$app/stores';
	import { site } from '$lib/site';

	/** Page title without the site name; omit on the home page. */
	export let title = '';
	export let description = site.description;
	export let type: 'website' | 'article' = 'website';
	export let publishedTime = '';
	export let tags: string[] = [];
	export let noindex = false;

	$: fullTitle = title ? `${title} · ${site.name}` : `${site.name} — ${site.tagline}`;
	$: canonical = `${$page.url.origin}${$page.url.pathname}`;
	$: image = `${$page.url.origin}/images/og.png`;
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}

	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={title || site.name} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title || site.name} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	{#if type === 'article' && publishedTime}
		<meta property="article:published_time" content={publishedTime} />
		{#each tags as tag}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}
</svelte:head>
