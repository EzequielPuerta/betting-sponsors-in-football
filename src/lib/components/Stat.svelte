<script lang="ts">
	import type { Snippet } from 'svelte';

	let { value, children }: { value: string; children: Snippet } = $props();
</script>

<div class="border-t-2 border-primary pt-2">
	<span class="block text-3xl font-extrabold text-primary tabular-nums md:text-4xl">{value}</span>
	<div class="text-sm">{@render children()}</div>
</div>
