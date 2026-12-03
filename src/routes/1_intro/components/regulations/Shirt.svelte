<script lang="ts">
	/** Camiseta basica. El cuerpo y las mangas se pintan por separado: en la Premier solo quedan las mangas */
	let {
		body,
		sleeve,
		color = 'var(--color-primary)'
	}: { body: boolean; sleeve: boolean; /** Color de lo pintado */ color?: string } = $props();

	const ON = $derived(color);
	const OFF = 'var(--color-base-300)';
</script>

<svg viewBox="0 0 24 24" class="w-full" aria-hidden="true">
	<g>
		<path d="M8 2C9 5 15 5 16 2L18 3V22H6V3Z" style:fill={body ? ON : OFF} />
		<!-- las dos mangas: con una sola, en este tamaño casi no se ve -->
		<path d="M18 3l2 1 3.5 5-4 2.500L18 9.500Z" style:fill={sleeve ? ON : OFF} />
		<path d="M6 3 4 4 .5 9l4 2.500L6 9.500Z" style:fill={sleeve ? ON : OFF} />
	</g>
	<!-- costuras: separan la manga del cuerpo -->
	<path d="M6 3v6.500M18 3v6.500" stroke="var(--color-base-200)" stroke-width="0.8" />
</svg>

<style>
	path {
		transition: fill 0.5s;
	}

	@media (prefers-reduced-motion: reduce) {
		path {
			transition: none;
		}
	}
</style>
