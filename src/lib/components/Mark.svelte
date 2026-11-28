<script lang="ts">
	export let size = 36;
</script>

<!-- The 999 mark: three nines in a ring. -->
<svg
	width={size}
	height={size}
	viewBox="0 0 48 48"
	aria-hidden="true"
	class="shrink-0 text-ink"
>
	<circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" stroke-width="1.5" />
	<circle cx="24" cy="24" r="18" fill="none" stroke="rgb(var(--accent))" stroke-width="1" stroke-dasharray="2 3" />
	<text
		x="24"
		y="30.5"
		text-anchor="middle"
		font-family="Fraunces, Georgia, serif"
		font-size="17"
		font-weight="600"
		letter-spacing="-0.5"
		fill="currentColor">999</text
	>
</svg>
