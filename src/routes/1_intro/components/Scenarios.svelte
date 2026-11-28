<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import Rich from '$lib/components/Rich.svelte';
	import { inline } from '$lib/i18n/rich';
	import { useData, useText } from '../text';
	import type { ScenarioCount } from '$lib/types/global';
	import { fmt } from '$lib/utils/format';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const stats = $derived($dataStore.global!);
	const scenarios = $derived(stats.scenarios);
	const argentina = $derived(stats.argentina);
	/** Proporcion de camisetas con apuestas en el ultimo año (el de Argentina), todos los paises */
	const average = $derived(
		stats.industries.series.find((s) => s.name === 'Apuestas Online')!.values.at(-1)!
	);

	/** Argentina se muestra siempre: dentro del top si entra, y si no, aparte al final */
	const isArgentina = (s: ScenarioCount) =>
		s.country === argentina.country &&
		s.division === argentina.division &&
		s.season === argentina.season;
	const outside = $derived(!scenarios.top.some(isArgentina));
	const rows = $derived([
		...scenarios.top.map((s, i) => ({ ...s, rank: i + 1 })),
		...(outside ? [{ ...argentina, rank: argentina.rank }] : [])
	]);
</script>

<figure class="font-sans">
	<figcaption class="mb-4">
		<h4 class="text-xl font-bold">{text('scenarios.title')}</h4>
		<p class="text-sm text-base-content/60">
			{text('scenarios.unit', { total: scenarios.total, min: scenarios.minKits })}
		</p>
	</figcaption>
	<ol class="flex flex-col gap-2">
		{#each rows as row (`${row.country}-${row.division}-${row.season}`)}
			{@const highlight = isArgentina(row)}
			<li
				class="grid grid-cols-[2rem_1fr_3.5rem] items-center gap-2"
				class:mt-3={highlight && outside}
				class:border-t={highlight && outside}
				class:border-dashed={highlight && outside}
				class:border-base-content={highlight && outside}
				class:pt-3={highlight && outside}
			>
				<span class="text-right text-sm text-base-content/50 tabular-nums">{row.rank ?? '–'}</span>
				<div>
					<div class="flex flex-wrap items-baseline gap-x-2">
						<span class="font-bold" class:text-primary={highlight}>
							{dataName('country', row.country)}
							{row.season}
						</span>
						<span class="text-xs text-base-content/60">
							{text(`scenarios.division${row.division}`)} · {text('common.count', row)}
						</span>
					</div>
					<div class="mt-1 h-2 bg-base-300">
						<div
							class="h-full"
							class:bg-primary={highlight}
							class:bg-secondary={!highlight}
							style:width="{(row.bet / row.kits) * 100}%"
						></div>
					</div>
				</div>
				<span class="text-right text-lg font-extrabold tabular-nums">
					{$fmt.percent(row.bet / row.kits)}
				</span>
			</li>
		{/each}
	</ol>
	<!-- el texto afirma que es el record argentino: si los datos dejan de decirlo, no se muestra -->
	{#if outside && argentina.rank !== null && argentina.isRecord}
		<p class="mt-4 border-l-4 border-primary pl-3 text-base">
			<Rich
				html={inline(
					text('scenarios.argentina', {
						season: argentina.season,
						rank: argentina.rank,
						total: scenarios.total,
						bet: argentina.bet,
						kits: argentina.kits,
						pct: $fmt.percent(argentina.bet / argentina.kits),
						average: $fmt.percent(average)
					})
				)}
			/>
		</p>
	{/if}
	<p class="mt-3 text-xs text-base-content/60">
		{text('scenarios.incomplete', { n: scenarios.allTotal - scenarios.total })}
	</p>
</figure>
