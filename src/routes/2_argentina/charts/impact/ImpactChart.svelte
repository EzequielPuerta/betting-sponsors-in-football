<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import { pickedIds } from '$lib/stores/picks';
	import { toPoints } from '$lib/utils/jitter';
	import { impactByRound } from '$lib/utils/impact';
	import ImpactViews, { type ImpactView } from './ImpactViews.svelte';

	let {
		width,
		height,
		view,
		highlight = null,
		interactive = true
	}: {
		width: number;
		height: number;
		view: ImpactView;
		highlight?: string | null;
		interactive?: boolean;
	} = $props();

	const matches = $derived($dataStore.matches ?? []);
	const points = $derived(toPoints(matches, new Set($pickedIds)));
	const barRows = $derived(impactByRound(matches));
</script>

<ImpactViews
	{width}
	{height}
	{view}
	{highlight}
	{interactive}
	{points}
	{barRows}
	teams={$dataStore.teams ?? []}
	sponsors={$dataStore.sponsors ?? []}
	groups={$dataStore.industries?.groups ?? []}
/>
