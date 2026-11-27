<script lang="ts">
	import type { Snippet } from 'svelte';
	import Highlight from '$lib/components/Highlight.svelte';
	import { IMPACT_COLORS, PICK_COLORS } from '$lib/constants/colors';

	let { color, children }: { color: 'none' | 'one' | 'both' | 'rest'; children: Snippet } =
		$props();

	const colors = { ...IMPACT_COLORS, ...PICK_COLORS };
</script>

<!-- texto resaltado con el punto de color que usa el grafico -->
<Highlight color={colors[color]}>{@render children()}</Highlight>
