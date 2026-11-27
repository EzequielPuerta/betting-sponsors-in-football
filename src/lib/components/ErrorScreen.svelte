<script lang="ts">
	import type { Snippet } from 'svelte';

	/** Pantalla completa de error: codigo grande, explicacion y que se puede hacer */
	let {
		code,
		title,
		body,
		actions
	}: { code?: number; title: string; body: string; actions: Snippet } = $props();
</script>

<main
	class="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center font-sans"
	role="alert"
>
	{#if code}
		<p class="text-8xl leading-none font-extrabold text-primary md:text-9xl">{code}</p>
	{/if}
	<h1 class="text-3xl md:text-4xl">{title}</h1>
	<p class="max-w-md text-base-content/70">{body}</p>
	<div class="mt-2 flex flex-wrap justify-center gap-3">{@render actions()}</div>
</main>
