<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<section class="border-t-2 border-base-300 pt-3">
	<h4 class="kicker mb-1">{title}</h4>
	{@render children()}
</section>
