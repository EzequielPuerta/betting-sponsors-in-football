<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- Tarjetas en dos columnas. En markdown: <Cards> con un <Card title="..."> por tarjeta -->
<div class="grid gap-4 font-sans md:grid-cols-2">
	{@render children()}
</div>
