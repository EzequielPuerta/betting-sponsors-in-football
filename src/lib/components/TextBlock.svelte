<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="prose-story column flex flex-col gap-5 py-10">
	{@render children()}
</div>
