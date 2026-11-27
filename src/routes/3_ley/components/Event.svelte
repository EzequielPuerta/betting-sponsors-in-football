<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		date,
		title,
		highlight = false,
		children
	}: {
		/** Como se muestra la fecha, ya escrita en el idioma del archivo */
		date: string;
		title: string;
		/** Los hechos decisivos: punto lleno y fondo */
		highlight?: boolean;
		children: Snippet;
	} = $props();
</script>

<li class="relative pl-6">
	<span
		class="absolute -left-[9px] size-4 rounded-full border-2 border-primary {highlight
			? 'top-4 bg-primary'
			: 'top-0.5 bg-base-100'}"
		aria-hidden="true"
	></span>
	<div class={highlight ? 'border-t-4 border-primary bg-base-200 p-4' : ''}>
		<p class="kicker">{date}</p>
		<h4 class="mt-1 text-xl leading-tight font-bold">{title}</h4>
		<div class="timeline-text">{@render children()}</div>
	</div>
</li>
