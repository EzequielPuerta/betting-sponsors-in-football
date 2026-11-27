<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import AdaptiveScrolly from '$lib/components/scrolly/AdaptiveScrolly.svelte';
	import ImpactChart from '../../charts/impact/ImpactChart.svelte';
	import { configurations, type ImpactState } from '../../charts/impact/configurations';
	import { provideShow } from '$lib/components/scrolly/story';

	/** Los `<Step>` del markdown */
	let { children }: { children: Snippet } = $props();

	let chartState = $state<ImpactState>('all');
	const sectionProps = $derived(configurations[chartState]);

	provideShow((view) => (chartState = view as ImpactState));

	// El gráfico "engancha" al llegar: al pasar cerca del comienzo de esta sección, la pantalla se acomoda sola.
	onMount(() => {
		document.documentElement.classList.add('snap-proximity');
		return () => document.documentElement.classList.remove('snap-proximity');
	});
</script>

<div id="impacto" class="snap-start">
	{#snippet telling()}
		{@render children()}
	{/snippet}

	<AdaptiveScrolly {telling} content={ImpactChart} props={sectionProps} />
</div>
