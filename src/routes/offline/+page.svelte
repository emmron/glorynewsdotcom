<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import Mark from '$lib/components/Mark.svelte';

	let online = false;

	onMount(() => {
		online = navigator.onLine;
		const update = () => (online = navigator.onLine);
		window.addEventListener('online', update);
		window.addEventListener('offline', update);
		return () => {
			window.removeEventListener('online', update);
			window.removeEventListener('offline', update);
		};
	});
</script>

<SEO title="Offline" description="You’re offline." noindex />

<div class="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
	<Mark size={56} />
	<h1 class="display mt-8 text-4xl font-medium">You’re offline</h1>
	<p class="mt-4 text-lg text-muted">
		Stories you’ve already opened are saved on this device. Reconnect to browse the rest of the archive.
	</p>
	{#if online}
		<p class="mt-6 rounded-full bg-raised px-4 py-2 text-sm text-ink">You’re back online.</p>
	{/if}
	<a href="/" class="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bg hover:bg-accent hover:text-accent-ink">
		Back to the front page
	</a>
</div>
