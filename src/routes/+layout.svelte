<script lang="ts">
	import '../app.css';
	import { dev } from '$app/environment';
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import registerServiceWorker from '$lib/pwa/registerServiceWorker';
	import Mark from '$lib/components/Mark.svelte';
	import { site } from '$lib/site';

	const nav = [
		{ href: '/news', label: 'Archive' },
		{ href: '/timeline', label: 'Timeline' },
		{ href: '/discography', label: 'Discography' },
		{ href: '/about', label: 'About' }
	];

	let menuOpen = false;
	let dark = true;

	const isDark = () =>
		document.documentElement.classList.contains('dark') ||
		(!document.documentElement.classList.contains('light') && window.matchMedia('(prefers-color-scheme: dark)').matches);

	onMount(() => {
		dark = isDark();
		if (!dev) registerServiceWorker();
	});

	afterNavigate(() => {
		menuOpen = false;
	});

	function toggleTheme() {
		const next = isDark() ? 'light' : 'dark';
		const root = document.documentElement;
		root.classList.remove('light', 'dark');
		root.classList.add(next);
		try {
			localStorage.setItem('theme', next);
		} catch {
			/* storage unavailable: the choice lasts for this page view */
		}
		dark = next === 'dark';
	}

	$: path = $page.url.pathname;
	const isActive = (href: string, current: string) => current === href || current.startsWith(`${href}/`);
</script>

<svelte:head>
	<meta name="theme-color" content="#0c0b11" media="(prefers-color-scheme: dark)" />
	<meta name="theme-color" content="#f8f6f1" media="(prefers-color-scheme: light)" />
</svelte:head>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
>
	Skip to content
</a>

<div class="flex min-h-screen flex-col">
	<div class="border-b border-line">
		<div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs text-faint sm:px-6">
			<span class="truncate">In memory of {site.subject} <span class="tabular-nums">({site.lifespan})</span></span>
			<span class="hidden shrink-0 sm:inline">Unofficial fan archive</span>
		</div>
	</div>

	<header class="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
		<nav class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6" aria-label="Main">
			<a href="/" class="flex min-w-0 items-center gap-3" aria-label={`${site.name} home`}>
				<Mark size={34} />
				<span class="min-w-0 leading-none">
					<span class="display block truncate text-lg font-semibold text-ink">{site.name}</span>
					<span class="mt-1 block truncate text-[0.6875rem] uppercase tracking-[0.16em] text-faint">Juice WRLD news</span>
				</span>
			</a>

			<div class="hidden items-center gap-1 md:flex">
				{#each nav as link}
					<a
						href={link.href}
						aria-current={isActive(link.href, path) ? 'page' : undefined}
						class="rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:text-ink aria-[current=page]:bg-raised aria-[current=page]:text-ink"
					>
						{link.label}
					</a>
				{/each}
			</div>

			<div class="flex items-center gap-1">
				<a
					href="/news#search"
					class="rounded-full p-2.5 text-muted transition hover:bg-raised hover:text-ink"
					aria-label="Search the archive"
				>
					<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
						<circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
					</svg>
				</a>
				<button
					type="button"
					class="rounded-full p-2.5 text-muted transition hover:bg-raised hover:text-ink"
					aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
					on:click={toggleTheme}
				>
					{#if dark}
						<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
							<circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
						</svg>
					{:else}
						<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
						</svg>
					{/if}
				</button>
				<button
					type="button"
					class="rounded-full p-2.5 text-muted transition hover:bg-raised hover:text-ink md:hidden"
					aria-label="Menu"
					aria-expanded={menuOpen}
					aria-controls="mobile-menu"
					on:click={() => (menuOpen = !menuOpen)}
				>
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
						{#if menuOpen}
							<path d="M6 6l12 12M18 6 6 18" />
						{:else}
							<path d="M4 7h16M4 12h16M4 17h16" />
						{/if}
					</svg>
				</button>
			</div>
		</nav>

		{#if menuOpen}
			<div id="mobile-menu" class="border-t border-line bg-bg px-4 pb-4 pt-2 md:hidden">
				{#each nav as link}
					<a
						href={link.href}
						aria-current={isActive(link.href, path) ? 'page' : undefined}
						class="display block border-b border-line py-3 text-xl text-ink aria-[current=page]:text-accent"
					>
						{link.label}
					</a>
				{/each}
			</div>
		{/if}
	</header>

	<main id="main" class="flex-1">
		<slot />
	</main>

	<footer class="mt-24 border-t border-line">
		<div class="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
			<div>
				<a href="/" class="flex items-center gap-3">
					<Mark size={30} />
					<span class="display text-lg font-semibold">{site.name}</span>
				</a>
				<p class="mt-4 max-w-sm text-sm leading-relaxed text-muted">
					A sourced record of the news in the life and legacy of Juice WRLD. Unofficial and fan-made — not affiliated
					with his estate, Grade A Productions or Interscope Records.
				</p>
			</div>
			<div>
				<p class="kicker text-faint">Explore</p>
				<ul class="mt-4 space-y-2.5 text-sm">
					{#each nav as link}
						<li><a href={link.href} class="text-muted hover:text-ink">{link.label}</a></li>
					{/each}
					<li><a href="/rss.xml" class="text-muted hover:text-ink">RSS feed</a></li>
				</ul>
			</div>
			<div>
				<p class="kicker text-faint">Need support?</p>
				<ul class="mt-4 space-y-2.5 text-sm text-muted">
					<li>Call or text <a href="tel:988" class="link-underline text-ink">988</a> (U.S.)</li>
					<li>
						SAMHSA Helpline: <a href="tel:18006624357" class="link-underline text-ink">1-800-662-4357</a>
					</li>
					<li>
						<a href="https://www.eifoundation.org/partners/live-free-999" target="_blank" rel="noopener noreferrer" class="link-underline">
							Live Free 999
						</a>
					</li>
				</ul>
			</div>
		</div>
		<div class="border-t border-line">
			<p class="mx-auto max-w-6xl px-4 py-6 text-xs text-faint sm:px-6">
				Summaries are original writing based on the linked reporting. All trademarks belong to their owners.
			</p>
		</div>
	</footer>
</div>
