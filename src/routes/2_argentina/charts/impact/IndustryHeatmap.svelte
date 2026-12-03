<script lang="ts">
	import { HeatmapPlot } from '@fundar/data-chart-telling';
	import { t, td } from '../../text';
	import HeatmapHover, { type PlotArea } from './HeatmapHover.svelte';
	import HeatmapTip from './HeatmapTip.svelte';
	import { HEATMAP_COLORS } from '$lib/constants/colors';
	import { BET_INDUSTRY } from '$lib/constants/industry';
	import { isMobile } from '$lib/stores/device';
	import { fmt } from '$lib/utils/format';
	import type { SponsorRow, Team } from '$lib/types/match';

	let {
		width,
		height,
		teams,
		sponsors,
		highlight = null,
		interactive = true
	}: {
		width: number;
		height: number;
		teams: Team[];
		sponsors: SponsorRow[];
		/** Rubro (como viene en los datos) que se resalta solo mientras el mouse no esta sobre otro */
		highlight?: string | null;
		/** Responde al mouse (resaltado, porcentaje y tooltip). Sin esto solo se ve el resaltado que se le pide */
		interactive?: boolean;
	} = $props();

	type Kind = 'bet' | 'finance' | 'other' | 'empty';
	type Cell = { club: string; industry: string; kind: Kind; sponsors: string; share: string };
	const FINANCE = 'Finanzas';

	// los rubros al final: sin dato
	const LAST = ['Sin clasificar', 'Sin sponsor'];

	/** Rubros presentes en alguna camiseta: apuestas primero, despues los de mas clubes */
	const industries = $derived.by(() => {
		const names = [...new Set(sponsors.map((s) => s.industry))];
		const size = (name: string) =>
			new Set(sponsors.filter((s) => s.industry === name).map((s) => s.teamId)).size;
		const rank = (name: string) => (name === BET_INDUSTRY ? -1 : LAST.includes(name) ? 1 : 0);
		return names.sort((a, z) => rank(a) - rank(z) || size(z) - size(a) || a.localeCompare(z));
	});

	/** Clubes agrupados por su primer rubro (los de apuestas primero), para que las celdas formen bloques */
	const clubs = $derived(
		[...teams].sort((a, z) => {
			const first = (id: string) =>
				Math.min(
					...sponsors.filter((s) => s.teamId === id).map((s) => industries.indexOf(s.industry)),
					industries.length
				);
			return first(a.id) - first(z.id) || a.name.localeCompare(z.name);
		})
	);

	/** Que parte de los clubes tiene alguna marca de cada rubro (se calcula una vez por rubro, no por celda) */
	const shareOf = $derived(
		Object.fromEntries(
			industries.map((industry) => [
				industry,
				$fmt.percent(
					new Set(sponsors.filter((s) => s.industry === industry).map((s) => s.teamId)).size /
						teams.length
				)
			])
		)
	);

	const cells = $derived.by(() => {
		const out: Cell[] = [];
		for (const club of clubs) {
			for (const industry of industries) {
				const rows = sponsors.filter((s) => s.teamId === club.id && s.industry === industry);
				out.push({
					club: club.name,
					industry: $td('industry', industry),
					kind:
						rows.length === 0
							? 'empty'
							: industry === BET_INDUSTRY
								? 'bet'
								: industry === FINANCE
									? 'finance'
									: 'other',
					sponsors: rows.map((s) => s.sponsor).join(', '),
					share: shareOf[industry]
				});
			}
		}
		return out;
	});

	// en pantalla ancha los clubes (el eje mas largo) van en X; en el celular, en Y
	const clubAxis = $derived($isMobile ? 'y' : 'x');
	const industryAxis = $derived($isMobile ? 'x' : 'y');
	const data = $derived(cells.map((c) => ({ ...c, value: c.kind === 'empty' ? 0 : 1 })));

	const labels = $derived({
		bet: $t('heatmap.kind.bet'),
		finance: $td('industry', FINANCE),
		other: $t('heatmap.kind.other'),
		empty: $t('heatmap.kind.empty')
	});
	const clubNames = $derived(clubs.map((c) => c.name));
	const industryNames = $derived(industries.map((name) => $td('industry', name)));

	const areaOf = (c: Cell) =>
		clubAxis === 'x'
			? { x: { from: c.club, to: c.club }, y: { from: c.industry, to: c.industry } }
			: { y: { from: c.club, to: c.club }, x: { from: c.industry, to: c.industry } };

	/** Base: celda vacia; encima, los rubros de cada club y, resaltadas, las casas de apuestas */
	const segments = $derived({
		default: [
			{ styles: { fill: HEATMAP_COLORS.empty, fillOpacity: 1 } },
			{
				areas: cells.filter((c) => c.kind === 'finance').map(areaOf),
				styles: { fill: HEATMAP_COLORS.finance, fillOpacity: 0.85 }
			},
			{
				areas: cells.filter((c) => c.kind === 'other').map(areaOf),
				styles: { fill: 'var(--color-base-content)', fillOpacity: 0.35 }
			},
			{
				areas: cells.filter((c) => c.kind === 'bet').map(areaOf),
				styles: {
					fill: HEATMAP_COLORS.bet,
					fillOpacity: 1,
					stroke: 'var(--color-base-content)',
					strokeWidth: 1.5
				}
			}
		]
	});

	/** Los nombres largos se cortan en el eje (el tooltip los muestra enteros) */
	const shorten = (max: number) => (value: unknown) => {
		const name = String(value);
		return name.length > max ? `${name.slice(0, max - 1).trimEnd()}…` : name;
	};

	// clubes en el eje largo (girados si van abajo); rubros en dos lineas si van a la izquierda
	const clubScale = $derived({
		label: '',
		domain: clubAxis === 'y' ? [...clubNames].reverse() : clubNames,
		tickFormat: shorten($isMobile ? 15 : 24),
		...(clubAxis === 'x' ? { tickRotate: 90 } : {})
	});
	const industryScale = $derived({
		label: '',
		domain: industryAxis === 'y' ? [...industryNames].reverse() : industryNames,
		tickFormat: shorten(industryAxis === 'y' ? 30 : 19),
		...(industryAxis === 'x' ? { tickRotate: 90 } : { lines: 2 })
	});

	/** Rubro sobre el que esta el mouse y margenes del grafico: con eso se dibuja el resaltado de su fila */
	let hoveredIndustry = $state<string | null>(null);
	let area = $state<PlotArea | null>(null);

	const reporter = {
		type: 'component' as const,
		component: HeatmapHover,
		props: {
			onindustry: (name: string | null) => (hoveredIndustry = name),
			ongeometry: (a: PlotArea) => (area = a)
		}
	};
	// estos marcadores no cambian nunca: el resaltado va aparte, sobre el grafico
	const markers = [{ type: 'hover' as const, strategy: 'punctual' as const }, reporter];

	const plotHeight = $derived(height - 76);

	/** Banda sobre el rubro hovereado (la fila; en el celular, la columna) y la etiqueta con su porcentaje */
	const overlay = $derived.by(() => {
		const forced = highlight ? $td('industry', highlight) : null;
		const active = interactive ? (hoveredIndustry ?? forced) : forced;
		if (!area || active === null) return null;
		const index = industryNames.indexOf(active);
		if (index < 0) return null;
		const share = data.find((c) => c.industry === active)?.share ?? '';
		if (industryAxis === 'y') {
			const row = area.height / industryNames.length;
			const top = area.top + index * row;
			return {
				band: `left:${area.left}px;top:${top}px;width:${area.width}px;height:${row}px`,
				label: `left:${area.left + area.width - 6}px;top:${top + row / 2}px;transform:translate(-100%,-50%)`,
				share
			};
		}
		const column = area.width / industryNames.length;
		const left = area.left + index * column;
		const row = area.height / clubNames.length;
		return {
			band: `left:${left}px;top:${area.top}px;width:${column}px;height:${area.height}px`,
			label: `left:${left + column / 2}px;top:${area.top + row / 2}px;transform:translate(-50%,-50%)`,
			share
		};
	});
</script>

{#snippet content({ rows }: { rows: (typeof data)[number][] })}
	<HeatmapTip cell={rows[0]} />
{/snippet}

<div role="img" aria-label={$t('heatmap.aria')} class="flex flex-col font-sans">
	<ul class="flex flex-wrap gap-x-4 gap-y-1 px-2 pt-10 text-xs text-base-content/70">
		{#each ['bet', 'finance', 'other', 'empty'] as const as kind (kind)}
			<li class="flex items-center gap-1.5">
				<span
					class="inline-block size-3 border border-base-300"
					style:background-color={HEATMAP_COLORS[kind]}
				></span>
				{labels[kind as Kind]}
			</li>
		{/each}
	</ul>
	<!-- sin mouse, ni el resaltado ni el tooltip se activan; al volver a ser interactivo responde de nuevo -->
	<div class="relative" class:pointer-events-none={!interactive}>
		<HeatmapPlot
			{width}
			height={plotHeight}
			{data}
			x={clubAxis === 'x' ? 'club' : 'industry'}
			y={clubAxis === 'x' ? 'industry' : 'club'}
			color="value"
			styles={{ values: { show: false } }}
			{segments}
			tooltip={interactive ? { strategy: 'punctual', content } : false}
			{markers}
			legend={false}
			scales={{
				x: clubAxis === 'x' ? clubScale : industryScale,
				y: clubAxis === 'x' ? industryScale : clubScale
			}}
		/>
		{#if overlay}
			<!-- el resaltado no es parte del grafico: asi mover el mouse no lo dibuja de nuevo -->
			<div class="pointer-events-none absolute bg-base-content/20" style={overlay.band}></div>
			<span
				class="pointer-events-none absolute text-base leading-none font-bold [text-shadow:0_0_4px_var(--color-base-100),0_0_4px_var(--color-base-100)]"
				style={overlay.label}>{overlay.share}</span
			>
		{/if}
	</div>
</div>
