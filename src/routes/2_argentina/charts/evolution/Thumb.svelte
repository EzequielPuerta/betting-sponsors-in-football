<script lang="ts">
	import { base } from '$app/paths';
	import type { KitHistory } from '$lib/types/kits';

	/** La miniatura `index` de la hoja; ocupa el ancho que le den */
	let { history, index }: { history: KitHistory; index: number } = $props();

	const column = $derived(index % history.columns);
	const row = $derived(Math.floor(index / history.columns));
</script>

<span
	class="block w-full bg-no-repeat"
	style:aspect-ratio="{history.tile[0]} / {history.tile[1]}"
	style:background-image="url({base}/{history.sheet})"
	style:background-size="{history.columns * 100}% {history.rows * 100}%"
	style:background-position="{(column / (history.columns - 1)) * 100}% {(row / (history.rows - 1)) *
		100}%"
></span>
