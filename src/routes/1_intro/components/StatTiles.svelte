<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import { useText } from '../text';

	const text = useText();

	const stats = $derived($dataStore.global!);

	/** Primero el universo analizado y despues cuanto de eso son apuestas online */
	const totals = $derived([
		{ value: stats.totals.kits, label: text('stats.kits') },
		{ value: stats.totals.teams, label: text('stats.teams') },
		{ value: stats.totals.brands, label: text('stats.brands') }
	]);
	const betTiles = $derived.by(() => {
		const { betting, totals } = stats;
		const share = (part: number, whole: number) => $fmt.percent(part / whole, 1);
		return [
			{
				value: betting.brands,
				label: text('stats.betBrands', { share: share(betting.brands, totals.brands) })
			},
			{
				value: betting.kits,
				label: text('stats.betKits', { share: share(betting.kits, totals.kits) })
			},
			{
				value: betting.teams,
				label: text('stats.betTeams', { share: share(betting.teams, totals.teams) })
			},
			{
				value: betting.countries,
				label: text('stats.betCountries', { total: totals.countries })
			}
		];
	});
</script>

<div class="flex flex-col gap-6 font-sans">
	<ul class="grid grid-cols-2 gap-4 md:grid-cols-3">
		{#each totals as tile (tile.label)}
			<li class="border-t border-base-300 pt-2">
				<span class="block text-4xl font-extrabold tabular-nums">{$fmt.number(tile.value)}</span>
				<span class="text-sm">{tile.label}</span>
			</li>
		{/each}
	</ul>
	<ul class="grid grid-cols-2 gap-4 md:grid-cols-4">
		{#each betTiles as tile (tile.label)}
			<li class="border-t-2 border-primary pt-2">
				<span class="block text-4xl font-extrabold text-primary tabular-nums">
					{$fmt.number(tile.value)}
				</span>
				<span class="text-sm">{tile.label}</span>
			</li>
		{/each}
	</ul>
</div>
