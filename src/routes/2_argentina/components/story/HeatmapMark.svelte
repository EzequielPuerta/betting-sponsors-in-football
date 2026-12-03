<script lang="ts">
	import type { Snippet } from 'svelte';
	import Highlight from '$lib/components/Highlight.svelte';
	import { HEATMAP_COLORS } from '$lib/constants/colors';

	let {
		kind,
		children
	}: {
		kind: 'bet' | 'finance' | 'other';
		children?: Snippet;
	} = $props();
</script>

<!-- texto resaltado con el cuadradito de color que usa la celda del heatmap -->
<Highlight color={HEATMAP_COLORS[kind]} shape="square">{@render children?.()}</Highlight>
