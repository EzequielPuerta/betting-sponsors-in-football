<script lang="ts">
	import type { Snippet } from 'svelte';
	import AdaptiveScrolly from '$lib/components/scrolly/AdaptiveScrolly.svelte';
	import { provideShow } from '$lib/components/scrolly/story';
	import BanChart from '../charts/BanChart.svelte';
	import { VIEWS } from '../countries';

	/** Los `<Step view="...">` del markdown: cada uno cambia el pais del grafico */
	let { children }: { children: Snippet } = $props();

	let view = $state('brasil');
	const sectionProps = $derived({ photo: false, ...VIEWS[view] });

	provideShow((next) => (view = next));
</script>

{#snippet telling()}
	{@render children()}
{/snippet}

<AdaptiveScrolly {telling} content={BanChart} props={sectionProps} />
