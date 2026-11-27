<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- Linea de tiempo vertical. En markdown: <Timeline> con un <Event> por hecho, en orden -->
<ol class="ml-2 flex flex-col gap-8 border-l-2 border-base-300">
	{@render children()}
</ol>
