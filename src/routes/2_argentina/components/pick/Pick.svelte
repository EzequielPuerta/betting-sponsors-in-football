<script lang="ts">
	import type { Snippet } from 'svelte';
	import AdaptiveScrolly from '$lib/components/scrolly/AdaptiveScrolly.svelte';
	import MatchScatter from '../../charts/pick/MatchScatter.svelte';
	import { configurations, type PickState } from '../../charts/pick/configurations';
	import ScrollGate from './ScrollGate.svelte';
	import { provideShow } from '$lib/components/scrolly/story';

	/** Los `<Step>` del markdown */
	let { children }: { children: Snippet } = $props();

	let chartState = $state<PickState>('overview');
	const sectionProps = $derived(configurations[chartState]);

	provideShow((view) => (chartState = view as PickState));
</script>

{#snippet telling()}
	{@render children()}
{/snippet}

<div id="pick">
	<AdaptiveScrolly {telling} content={MatchScatter} props={sectionProps} />
</div>
<!-- no se puede seguir bajando hasta haber elegido -->
<ScrollGate targetId="pick" />
