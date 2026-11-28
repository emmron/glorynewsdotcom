<script lang="ts">
	import { page } from '$app/stores';
	import SEO from '$lib/components/SEO.svelte';
</script>

<SEO title={$page.status === 404 ? 'Not found' : 'Error'} noindex />

<div class="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
	<p class="display text-8xl font-medium tabular-nums text-ink/15 sm:text-9xl">{$page.status}</p>
	<h1 class="display mt-4 text-3xl font-medium sm:text-4xl">
		{$page.status === 404 ? 'This page isn’t in the archive.' : 'Something went wrong.'}
	</h1>
	{#if $page.status !== 404 && $page.error?.message}
		<p class="mt-3 text-muted">{$page.error.message}</p>
	{/if}
	<div class="mt-8 flex flex-wrap justify-center gap-3">
		<a href="/news" class="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bg hover:bg-accent hover:text-accent-ink">Browse the archive</a>
		<a href="/" class="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:border-ink/30">Front page</a>
	</div>
</div>
