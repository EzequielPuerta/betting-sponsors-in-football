<script lang="ts">
	import { ScatterPlot, type AxisBasedMarkersConfig } from '@fundar/data-chart-telling';
	import {
		DOT_RADIUS_RANGE,
		DOT_RADIUS_RANGE_MOBILE,
		GOALS_DOMAIN,
		HOUR_DOMAIN,
		HOUR_TICKS,
		MOBILE_BOTTOM_SPACE
	} from '$lib/constants/chart';
	import { IMPACT_ORDER } from '$lib/constants/impact';
	import { t } from '../../text';
	import { isMobile } from '$lib/stores/device';
	import { formatHour } from '$lib/utils/format';
	import { IMPACT_COLORS, INK_COLOR, PICK_COLORS } from '$lib/constants/colors';
	import { MAX_PICKS } from '$lib/constants/picks';
	import { dataStore } from '$lib/stores/dataStore';
	import { pickedIds, togglePick } from '$lib/stores/picks';
	import { toPoints } from '$lib/utils/jitter';
	import type { MatchPoint } from '$lib/types/match';
	import MatchTooltip from './MatchTooltip.svelte';

	let {
		width,
		height,
		points: givenPoints,
		colorBy = 'pick',
		interactive = false,
		onpick = (match: MatchPoint) => togglePick(match.id),
		maxReached = $pickedIds.length >= MAX_PICKS,
		highlightPicked = false
	}: {
		width: number;
		height: number;
		points?: MatchPoint[];
		colorBy?: 'pick' | 'impact';
		interactive?: boolean;
		onpick?: (match: MatchPoint) => void;
		maxReached?: boolean;
		highlightPicked?: boolean;
	} = $props();

	/** En el celular los rotulos son cortos, para que la leyenda entre en una fila */
	const impactKey = $derived($isMobile ? 'impactLabelShort' : 'impactLabel');

	// La libreria de graficos usa el texto de la columna de color como rotulo de la leyenda y del tooltip:
	// se arma en el idioma activo, y los ids internos (`impact`, `pick`) quedan para la logica.
	const points = $derived(
		(givenPoints ?? toPoints($dataStore.matches ?? [], new Set($pickedIds))).map((point) => ({
			...point,
			impactLabel: $t(`${impactKey}.${point.impact}`),
			pickLabel: $t(`pickLabel.${point.pick}`)
		}))
	);

	const rounds = Array.from({ length: 16 }, (_, i) => i + 1);

	const hint = (match: MatchPoint) => {
		if (!interactive) return undefined;
		if (match.pick === 'picked') return $t('pick.hint.picked');
		return maxReached ? $t('pick.hint.max') : $t('pick.hint.pick');
	};

	const markers = $derived<AxisBasedMarkersConfig[]>([
		{ type: 'hover', format: () => '' } as AxisBasedMarkersConfig,
		...(interactive || highlightPicked
			? [
					{
						type: 'dot',
						data: points,
						x: 'x',
						y: 'hour',
						r: (d: MatchPoint) => d.goals + (highlightPicked ? 1.6 : 0),
						styles: {
							dotFillOpacity: 0,
							dotStroke: INK_COLOR,
							dotStrokeWidth: 2.5,
							dotStrokeOpacity: (d: MatchPoint) => (highlightPicked && d.pick === 'picked' ? 1 : 0),
							cursor: interactive ? 'pointer' : undefined
						} as Extract<AxisBasedMarkersConfig, { type: 'dot' }>['styles'],
						onclick: interactive ? (_event: Event, row: MatchPoint) => onpick?.(row) : undefined
					} as AxisBasedMarkersConfig
				]
			: [])
	]);

	// Esquema y dominio con los mismos rotulos que llevan los puntos
	const impactDomain = $derived(IMPACT_ORDER.map((id) => $t(`${impactKey}.${id}`)));
	const pickDomain = $derived([$t('pickLabel.rest'), $t('pickLabel.picked')]);
	const scheme = $derived(
		colorBy === 'impact'
			? Object.fromEntries(IMPACT_ORDER.map((id, i) => [impactDomain[i], IMPACT_COLORS[id]]))
			: { [pickDomain[0]]: PICK_COLORS.rest, [pickDomain[1]]: PICK_COLORS.picked }
	);
</script>

{#snippet content({ rows }: { rows: MatchPoint[] })}
	<MatchTooltip match={rows[0]} hint={hint(rows[0])} />
{/snippet}

<ScatterPlot
	{width}
	height={$isMobile ? height - MOBILE_BOTTOM_SPACE : height}
	data={points}
	x="x"
	y="hour"
	r="goals"
	color={colorBy === 'impact' ? 'impactLabel' : 'pickLabel'}
	tooltip={{ strategy: 'punctual', content }}
	legend={colorBy === 'impact'
		? {
				series: { title: $t('chart.legend.impact'), columns: 3 },
				// en el celular no entra al lado: queda solo la de presencia
				r: { title: $t('chart.goals'), enabled: !$isMobile }
			}
		: { series: { enabled: false }, r: { title: $t('chart.goals') } }}
	{markers}
	scales={{
		x: {
			domain: [0.4, 16.6],
			ticks: rounds,
			// en el celular, solo el numero: el rotulo del eje ya dice que es la fecha
			tickFormat: (d: unknown) =>
				Number.isInteger(d) ? `${$isMobile ? '' : $t('chart.round.short')}${d}` : '',
			label: $t('chart.matchday'),
			grid: false
		},
		y: {
			domain: HOUR_DOMAIN,
			ticks: HOUR_TICKS,
			tickFormat: (d: unknown) => ($isMobile ? String(d) : formatHour(Number(d))),
			label: $t('chart.kickoff'),
			grid: true
		},
		r: { domain: GOALS_DOMAIN, range: $isMobile ? DOT_RADIUS_RANGE_MOBILE : DOT_RADIUS_RANGE },
		color: {
			scheme,
			domain: colorBy === 'impact' ? impactDomain : pickDomain
		}
	}}
	styles={{ dot: { dotStroke: 'black', dotFillOpacity: 0.8 } }}
/>
