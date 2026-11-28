<script lang="ts">
	import type { Snippet } from 'svelte';
	import Highlight from '$lib/components/Highlight.svelte';
	import { IMPACT_COLORS, PICK_COLORS } from '$lib/constants/colors';

	let {
		color,
		label,
		children
	}: {
		color: 'none' | 'one' | 'both' | 'rest';
		/** Para mostrar solo el punto (ver Highlight) */
		label?: string;
		children?: Snippet;
	} = $props();

	const colors = { ...IMPACT_COLORS, ...PICK_COLORS };
</script>

<!-- texto resaltado con el punto de color que usa el grafico -->
<Highlight color={colors[color]} {label}>{@render children?.()}</Highlight>
