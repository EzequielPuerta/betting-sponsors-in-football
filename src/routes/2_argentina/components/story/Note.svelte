<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- aclaracion en letra chica dentro de un paso -->
<div class="font-sans text-base text-base-content/70">{@render children()}</div>
