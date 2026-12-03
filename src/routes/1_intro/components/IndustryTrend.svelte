<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import { LinePlot } from '@fundar/data-chart-telling';
	import { INDUSTRY_COLORS } from '$lib/constants/colors';
	import ChartTooltip from '$lib/components/charts/ChartTooltip.svelte';
	import { useData, useText } from '../text';
	import { isMobile } from '$lib/stores/device';
	import { fmt } from '$lib/utils/format';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const industries = $derived($dataStore.global!.industries);

	let width = $state(0);
	const height = $derived($isMobile ? 360 : 440);

	const names = $derived(industries.series.map((s) => dataName('industry', s.name)));
	const scheme = $derived(
		Object.fromEntries(industries.series.map((s, i) => [names[i], INDUSTRY_COLORS[s.name]]))
	);
	/** Las apuestas online se destacan: el resto de los rubros va con linea fina */
	const segments = $derived(
		Object.fromEntries(
			industries.series.map((s, i) => [
				names[i],
				[
					{
						styles: {
							stroke: {
								stroke: INDUSTRY_COLORS[s.name],
								strokeWidth: s.name === 'Apuestas Online' ? 4 : 1.25
							}
						}
					}
				]
			])
		)
	);
	const rows = $derived(
		industries.series.flatMap((s, i) =>
			s.values.map((value, j) => ({
				year: Number(industries.years[j]),
				value: value * 100,
				industry: names[i]
			}))
		)
	);

	/** Contra cuanto se compara cada rubro: diez años antes del ultimo dato */
	const last = $derived(industries.years.length - 1);
	const reference = $derived(Math.max(0, last - 10));
</script>

{#snippet content({ rows: hovered }: { rows: (typeof rows)[number][] })}
	<ChartTooltip
		title={String(hovered[0].year)}
		entries={[...hovered]
			.sort((a, z) => z.value - a.value)
			.map((row) => ({
				label: row.industry,
				color: scheme[row.industry],
				value: $fmt.percent(row.value / 100)
			}))}
	/>
{/snippet}

<figure class="font-sans">
	<figcaption class="mb-3">
		<h4 class="text-xl font-bold">{text('trend.title')}</h4>
		<p class="text-sm text-base-content/60">{text('trend.unit')}</p>
	</figcaption>

	<div bind:clientWidth={width} style:min-height="{height}px">
		{#if width > 0}
			<LinePlot
				{width}
				{height}
				data={rows}
				x="year"
				y="value"
				color="industry"
				{segments}
				tooltip={{ strategy: 'x', content }}
				markers={[
					{
						type: 'hover',
						// una linea vertical en el año señalado y un punto sobre cada rubro
						back: [{ type: 'rule', axis: 'x', points: 'active' }],
						front: [{ type: 'dot' }]
					}
				]}
				legend={$isMobile ? false : { series: { columns: 6 } }}
				scales={{
					x: {
						domain: [Number(industries.years[0]), Number(industries.years[last])],
						tickFormat: (d: unknown) => (Number.isInteger(d) ? String(d) : ''),
						label: ''
					},
					y: {
						// con aire arriba: la curva de apuestas online llega al 22 % y no debe quedar cortada
						domain: [0, 25],
						ticks: [0, 5, 10, 15, 20, 25],
						tickFormat: (d: unknown) => $fmt.percent(Number(d) / 100),
						label: '',
						grid: true
					},
					color: { scheme, domain: names }
				}}
			/>
		{/if}
	</div>

	<ul class="mt-4 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
		{#each industries.series as series, i (series.name)}
			<li class="flex items-center gap-2 border-b border-base-300 py-1">
				<span
					class="size-2.5 shrink-0 rounded-full"
					style:background-color={INDUSTRY_COLORS[series.name]}
				></span>
				<span class="font-semibold">{names[i]}</span>
				<span class="ml-auto text-right text-base-content/70 tabular-nums">
					{text('trend.change', {
						from: $fmt.percent(series.values[reference]),
						year: industries.years[reference],
						to: $fmt.percent(series.values[last]),
						last: industries.years[last]
					})}
				</span>
			</li>
		{/each}
	</ul>
	<p class="mt-2 text-xs text-base-content/60">{text('trend.note')}</p>
</figure>
