<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- Cifras destacadas. En markdown: <Stats> con un <Stat value="..."> por cifra -->
<div class="grid grid-cols-2 gap-4 font-sans md:grid-cols-3">
	{@render children()}
</div>
