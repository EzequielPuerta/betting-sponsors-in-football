<script lang="ts">
	import { t } from '../../text';
	import IncompleteNotice from './IncompleteNotice.svelte';
	import MatchCard from './MatchCard.svelte';
	import ResultHeadline from './ResultHeadline.svelte';
	import { MAX_PICKS } from '$lib/constants/picks';
	import { dataStore } from '$lib/stores/dataStore';
	import { pickedMatches } from '$lib/stores/picks';
	import type { Match, Team } from '$lib/types/match';

	const teams = $derived(new Map(($dataStore.teams ?? []).map((t) => [t.id, t])));
	const picked = $derived($pickedMatches);
	const complete = $derived(picked.length >= MAX_PICKS);

	const betTeams = (match: Match) =>
		[teams.get(match.home.id), teams.get(match.away.id)].filter(
			(team): team is Team => !!team && team.betBrands.length > 0
		);

	/** Partidos con al menos una casa de apuestas en alguna camiseta */
	const withBet = $derived(picked.filter((m) => m.betImpact > 0).length);
	/** Marcas distintas (una marca en las dos camisetas cuenta una sola vez) y apariciones totales */
	const distinctBrands = $derived([
		...new Set(picked.flatMap((m) => betTeams(m).flatMap((t) => t.betBrands.map((b) => b.name))))
	]);
	const sightings = $derived(picked.reduce((sum, m) => sum + m.betBrands, 0));
</script>

<section id="resultado" class="border-y border-base-300 bg-base-200 py-16">
	<div class="column flex flex-col gap-10">
		{#if !complete}
			<IncompleteNotice picked={picked.length} />
		{:else}
			<ResultHeadline {withBet} {sightings} {distinctBrands} />

			<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each picked as match (match.id)}
					<MatchCard {match} {teams} />
				{/each}
			</div>

			<p class="prose-story text-base-content/80">
				{$t('results.closing', { total: $dataStore.matches?.length, max: MAX_PICKS })}
			</p>
		{/if}
	</div>
</section>
