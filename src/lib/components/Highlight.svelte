<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		children,
		color = null,
		label
	}: {
		children?: Snippet;
		color?: string | null;
		/** Sin texto a la vista, solo el punto: como lo nombran los lectores de pantalla */
		label?: string;
	} = $props();
</script>

<strong class="font-sans font-bold">
	{#if color}<span
			class="inline-block size-3 translate-y-px rounded-full align-baseline {label ? '' : 'mr-1'}"
			style:background-color={color}
		></span>{/if}{#if label}<span class="sr-only">{label}</span>{/if}{@render children?.()}
</strong>
