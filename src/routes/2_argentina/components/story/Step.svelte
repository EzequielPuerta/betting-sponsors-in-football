<script lang="ts">
	import type { Snippet } from 'svelte';
	import ScrollyStep from '$lib/components/scrolly/ScrollyStep.svelte';
	import { useShow } from './story';

	let {
		view,
		refresh = false,
		height,
		children
	}: {
		/** Estado del grafico mientras este paso esta en pantalla */
		view: string;
		/** Primer paso del scrolly: obliga a redibujar el grafico */
		refresh?: boolean;
		/** Cuanto scroll dura el paso (1 = lo normal) */
		height?: number;
		children: Snippet;
	} = $props();

	const show = useShow();
</script>

<ScrollyStep
	showData={refresh ? 'force-refresh' : true}
	symmetric="onEnter"
	onEnter={() => show(view)}
	{...height ? { dvhHeightFactor: height } : {}}
>
	<div class="step-text">{@render children()}</div>
</ScrollyStep>
