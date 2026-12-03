<script lang="ts">
	import type { BanYear } from '$lib/types/global';
	import { MIN_KITS_PER_YEAR } from '$lib/constants/kits';
	import { fmt } from '$lib/utils/format';
	import { t } from '../text';

	/** La serie de una division. El año resaltado se comparte con las otras para compararlas */
	let {
		years,
		title,
		at,
		rule = '',
		axis = true,
		hovered = $bindable(null)
	}: {
		years: BanYear[];
		title: string;
		/** Donde se marca la medida en el eje de años, si hubo */
		at?: number;
		/** Rotulo de la marca (se escribe en una sola de las divisiones) */
		rule?: string;
		/** Muestra los años abajo */
		axis?: boolean;
		hovered: number | null;
	} = $props();

	const FROM = 2000;
	const TO = 2027;
	// hasta el 100 %: en Brasil la curva pasa el 90 % y no debe quedar cortada
	const MAX = 1;
	const TICKS = [0, 0.5, 1];
	const PAD = { left: 40, right: 12, top: 18, bottom: 20 };
	const SERIES = [
		{ key: 'front', color: 'var(--color-primary)', stroke: 3 },
		{ key: 'sleeve', color: 'var(--match-plain)', stroke: 2 }
	] as const;

	let width = $state(0);
	let height = $state(0);

	const x = (year: number) =>
		PAD.left + ((year - FROM) / (TO - FROM)) * (width - PAD.left - PAD.right);
	const y = (share: number) =>
		height - PAD.bottom - (share / MAX) * (height - PAD.top - PAD.bottom);

	const drawn = $derived(years.filter((d) => d.kits >= MIN_KITS_PER_YEAR));
	// un año sin datos corta la linea; el punto suelto queda visible por la punta redondeada
	const line = (key: 'front' | 'sleeve') =>
		drawn
			.map((d, i) => {
				const point = `${x(d.year)},${y(d[key] / d.kits)}`;
				return drawn[i - 1]?.year === d.year - 1 ? `L${point}` : `M${point}h0.01`;
			})
			.join('');

	const shown = $derived(drawn.find((d) => d.year === hovered) ?? drawn.at(-1));

	function hover(event: PointerEvent) {
		const box = (event.currentTarget as Element).getBoundingClientRect();
		hovered = Math.round(
			FROM + ((event.clientX - box.x - PAD.left) / (width - PAD.left - PAD.right)) * (TO - FROM)
		);
	}
</script>

<div class="flex min-h-0 flex-1 flex-col">
	<!-- siempre de un renglon por dato, para que el grafico no cambie de alto de un pais a otro -->
	<p class="flex flex-wrap items-baseline gap-x-3 text-sm" aria-live="polite">
		<strong class="text-base">{title}</strong>
		{#if shown}
			{#each SERIES as series (series.key)}
				<span class="font-bold tabular-nums" style:color={series.color}>
					{$t(`chart.${series.key}Count`, { n: shown[series.key], total: shown.kits })}
				</span>
			{/each}
			<span class="text-base-content/60 tabular-nums">{shown.year}</span>
		{:else}
			<span class="text-base-content/60">{$t('chart.noData')}</span>
		{/if}
	</p>

	<div class="min-h-0 w-full flex-1" bind:clientWidth={width} bind:clientHeight={height}>
		{#if width && height}
			<svg
				{width}
				{height}
				class="block touch-pan-y"
				role="img"
				aria-label="{title}: {$t('chart.unit')}"
				onpointermove={hover}
				onpointerleave={() => (hovered = null)}
			>
				{#each TICKS as tick (tick)}
					<line x1={PAD.left} x2={width - PAD.right} y1={y(tick)} y2={y(tick)} class="grid-line" />
					<text x={PAD.left - 6} y={y(tick)} dy="0.32em" text-anchor="end" class="tick">
						{$fmt.percent(tick)}
					</text>
				{/each}
				{#if axis}
					{#each [2000, 2005, 2010, 2015, 2020, 2026] as year (year)}
						<text x={x(year)} y={height - 5} text-anchor="middle" class="tick">{year}</text>
					{/each}
				{/if}

				{#if at !== undefined}
					<!-- desde la marca en adelante rige la medida -->
					<rect
						x={x(at)}
						y={PAD.top}
						width={Math.max(0, x(TO) - x(at))}
						height={Math.max(0, y(0) - PAD.top)}
						class="after"
					/>
					<line x1={x(at)} x2={x(at)} y1={PAD.top} y2={y(0)} class="rule" />
					<text x={x(at)} y={PAD.top - 6} text-anchor="end" class="rule-label">{rule}</text>
				{/if}

				{#each SERIES as series (series.key)}
					<path
						d={line(series.key)}
						fill="none"
						stroke={series.color}
						stroke-width={series.stroke}
						stroke-linejoin="round"
						stroke-linecap="round"
					/>
				{/each}

				{#if shown}
					{#if hovered !== null}
						<line x1={x(shown.year)} x2={x(shown.year)} y1={PAD.top} y2={y(0)} class="cursor" />
					{/if}
					{#each SERIES as series (series.key)}
						<circle
							cx={x(shown.year)}
							cy={y(shown[series.key] / shown.kits)}
							r="4"
							fill={series.color}
						/>
					{/each}
				{/if}
			</svg>
		{/if}
	</div>
</div>

<style>
	.grid-line {
		stroke: var(--color-base-300);
	}
	.tick {
		fill: color-mix(in srgb, var(--color-base-content) 60%, transparent);
		font-size: 12px;
	}
	.after {
		fill: color-mix(in srgb, var(--color-base-content) 7%, transparent);
	}
	.rule {
		stroke: var(--color-base-content);
		stroke-dasharray: 4 3;
	}
	.rule-label {
		fill: var(--color-base-content);
		font-size: 12px;
		font-weight: 700;
	}
	.cursor {
		stroke: color-mix(in srgb, var(--color-base-content) 35%, transparent);
	}
	path {
		transition: d 0.5s ease;
	}
</style>
