<script lang="ts">
	import type { Snippet } from 'svelte';

	/** Una linea de ayuda, con el numero bien a la vista (en el celular se toca para llamar) */
	let {
		kicker,
		number,
		title,
		children
	}: { kicker: string; number: string; title: string; children: Snippet } = $props();
</script>

<!-- mismo estilo que los hitos destacados de la cronologia -->
<section class="border-t-4 border-primary bg-base-200 p-4">
	<p class="kicker">{kicker}</p>
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a href="tel:{number}" class="mt-1 block text-5xl font-extrabold text-primary tabular-nums">
		{number}
	</a>
	<h4 class="mt-1 text-xl leading-tight font-bold">{title}</h4>
	<div class="timeline-text">{@render children()}</div>
</section>
