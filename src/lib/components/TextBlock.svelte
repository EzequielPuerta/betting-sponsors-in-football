<script lang="ts">
	import type { Snippet } from 'svelte';

	/** `roomy`: mas aire arriba y abajo, para separar la prosa de lo que la rodea a pantalla completa */
	let { children, roomy = false }: { children: Snippet; roomy?: boolean } = $props();
</script>

<div class="story column flex flex-col gap-5 {roomy ? 'py-32' : 'py-10'}">
	{@render children()}
</div>
