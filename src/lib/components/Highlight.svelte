<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		children,
		color = null,
		label,
		shape = 'dot'
	}: {
		children?: Snippet;
		color?: string | null;
		/** Sin texto a la vista, solo el punto: como lo nombran los lectores de pantalla */
		label?: string;
		/** El punto es redondo, como en los puntos del grafico; cuadrado, como en las celdas */
		shape?: 'dot' | 'square';
	} = $props();
</script>

<strong class="font-sans font-bold">
	{#if color}<span
			class="inline-block size-3 translate-y-px align-baseline {shape === 'dot'
				? 'rounded-full'
				: ''} {label ? '' : 'mr-1'}"
			style:background-color={color}
		></span>{/if}{#if label}<span class="sr-only">{label}</span>{/if}{@render children?.()}
</strong>
