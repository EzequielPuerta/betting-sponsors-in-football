<script lang="ts" module>
	export type ImpactView =
		| 'scatter-plain'
		| 'scatter-impact'
		| 'bars'
		| 'clubs'
		| 'clubs-other'
		| 'industries'
		| 'heatmap';
</script>

<script lang="ts">
	import { fade } from 'svelte/transition';
	import { MOBILE_BOTTOM_SPACE } from '$lib/constants/chart';
	import { isMobile } from '$lib/stores/device';
	import MatchScatter from '../pick/MatchScatter.svelte';
	import type { IndustryGroup } from '$lib/types/industry';
	import type { MatchPoint, RoundImpactRow, SponsorRow, Team } from '$lib/types/match';
	import BetClubs from './BetClubs.svelte';
	import ImpactBars from './ImpactBars.svelte';
	import IndustryHeatmap from './IndustryHeatmap.svelte';
	import IndustryWheel from './IndustryWheel.svelte';

	let {
		width,
		height,
		view,
		points,
		barRows,
		teams,
		sponsors,
		groups,
		highlight = null,
		interactive = true
	}: {
		width: number;
		height: number;
		view: ImpactView;
		points: MatchPoint[];
		barRows: RoundImpactRow[];
		teams: Team[];
		sponsors: SponsorRow[];
		groups: IndustryGroup[];
		highlight?: string | null;
		interactive?: boolean;
	} = $props();

	const scatter = $derived(view === 'scatter-plain' || view === 'scatter-impact');
</script>

<!-- Cada vista se dibuja en su propia capa y se funden entre si: son graficos distintos de la misma historia. -->
<div class="relative" style:width="{width}px" style:height="{height}px">
	{#if scatter}
		<div class="absolute inset-0" transition:fade={{ duration: 450 }}>
			<MatchScatter
				{width}
				{height}
				{points}
				colorBy={view === 'scatter-impact' ? 'impact' : 'pick'}
				highlightPicked={view === 'scatter-impact'}
			/>
		</div>
	{:else if view === 'bars'}
		<div class="absolute inset-0" transition:fade={{ duration: 450 }}>
			<!-- un poco mas bajo: el rotulo del eje no tiene que quedar tapado por la barra de avance -->
			<ImpactBars
				{width}
				height={height - ($isMobile ? MOBILE_BOTTOM_SPACE + 12 : 32)}
				rows={barRows}
			/>
		</div>
	{:else if view === 'clubs'}
		<div class="absolute inset-0" transition:fade={{ duration: 450 }}>
			<BetClubs {width} {height} {teams} {sponsors} />
		</div>
	{:else if view === 'clubs-other'}
		<div class="absolute inset-0" transition:fade={{ duration: 450 }}>
			<BetClubs {width} {height} {teams} {sponsors} scope="other" />
		</div>
	{:else if view === 'industries'}
		<div class="absolute inset-0" transition:fade={{ duration: 450 }}>
			<IndustryWheel {width} {height} {groups} />
		</div>
	{:else if view === 'heatmap'}
		<div class="absolute inset-0" transition:fade={{ duration: 450 }}>
			<IndustryHeatmap {width} {height} {teams} {sponsors} {highlight} {interactive} />
		</div>
	{/if}
</div>
