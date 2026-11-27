<script lang="ts">
	import { BarPlot, type AxisBasedMarkersConfig } from '@fundar/data-chart-telling';
	import { t } from '../../text';
	import { IMPACT_ORDER } from '$lib/constants/impact';
	import { isMobile } from '$lib/stores/device';
	import { brighten, IMPACT_COLORS } from '$lib/constants/colors';
	import type { ImpactId, RoundImpactRow } from '$lib/types/match';
	import ChartTooltip from '$lib/components/charts/ChartTooltip.svelte';

	let {
		width,
		height,
		rows
	}: {
		width: number;
		height: number;
		rows: RoundImpactRow[];
	} = $props();

	const prefix = $derived($t('chart.round.short'));
	const roundLabel = (round: number) => `${prefix}${round}`;
	// `label` es el texto que la libreria muestra en la leyenda; `impact` queda como id interno
	const data = $derived(
		rows.map((row) => ({
			...row,
			fecha: roundLabel(row.round),
			label: $t(`impactLabel.${row.impact}`)
		}))
	);
	const labels = $derived(IMPACT_ORDER.map((id) => $t(`impactLabel.${id}`)));
</script>

{#snippet content({ rows: hovered }: { rows: (typeof data)[number][] })}
	<ChartTooltip
		title="{$t('chart.round.long')} {hovered[0].round}"
		entries={IMPACT_ORDER.map((impact) => {
			const n = hovered.find((r) => r.impact === impact)?.matches ?? 0;
			return {
				label: $t(`impactLabel.${impact}`),
				color: IMPACT_COLORS[impact],
				value: $t(n === 1 ? 'chart.matchCount.one' : 'chart.matchCount.many', { n })
			};
		})}
	/>
{/snippet}

<BarPlot
	markers={[
		{
			type: 'hover',
			// la barra con el mouse se ve un poco mas clara
			active: { fill: (row: { impact: ImpactId }) => brighten(IMPACT_COLORS[row.impact]) }
		} as AxisBasedMarkersConfig
	]}
	{width}
	{height}
	{data}
	x="fecha"
	y="matches"
	color="label"
	transforms={[{ type: 'stackY' }]}
	tooltip={{ strategy: 'x', content }}
	legend={{ series: { title: $t('chart.legend.impact'), columns: $isMobile ? 1 : 3 } }}
	scales={{
		x: {
			label: $t('chart.matchday'),
			domain: Array.from({ length: 16 }, (_, i) => roundLabel(i + 1))
		},
		y: { label: $t('chart.matches'), domain: [0, 15], ticks: [0, 5, 10, 15] },
		color: {
			scheme: Object.fromEntries(IMPACT_ORDER.map((id, i) => [labels[i], IMPACT_COLORS[id]])),
			domain: labels
		}
	}}
/>
