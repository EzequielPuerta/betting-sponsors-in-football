<script lang="ts">
	import { base } from '$app/paths';
	import type { BetLogos } from '$lib/types/brands';
	import { fmt } from '$lib/utils/format';
	import { useData, useText } from '../../text';

	/** El listado de lo que coincide con los filtros: resumen y un recorte del logo por camiseta, año por año */
	let {
		logos,
		found,
		onclose
	}: {
		logos: BetLogos;
		/** Indices en `logos.rows`, ya ordenados del año mas nuevo al mas viejo */
		found: number[];
		onclose: () => void;
	} = $props();

	const id = $props.id();
	const text = useText();
	const dataName = useData();

	let body = $state<HTMLDivElement>();

	// al cambiar los filtros se vuelve arriba
	$effect(() => {
		if (found && body) body.scrollTop = 0;
	});

	/** Cuantos paises se nombran antes de resumir el resto en "+N" */
	const SHOWN = 3;

	/** Los paises de lo encontrado, del que mas camisetas tiene al que menos */
	const countries = $derived.by(() => {
		const kits: Record<string, string[]> = {};
		for (const i of found) {
			const [country, division, year, , team] = logos.rows[i];
			(kits[country] ??= []).push(`${division}|${year}|${team}`);
		}
		return Object.entries(kits)
			.map(([country, all]) => ({ name: dataName('country', country), n: new Set(all).size }))
			.sort((a, z) => z.n - a.n || a.name.localeCompare(z.name));
	});

	const stats = $derived.by(() => {
		const rows = found.map((i) => logos.rows[i]);
		return [
			{
				label: text('explorer.kits'),
				value: $fmt.number(new Set(rows.map((r) => `${r[0]}|${r[1]}|${r[2]}|${r[4]}`)).size)
			},
			{
				label: text('explorer.teams'),
				value: $fmt.number(new Set(rows.map((r) => `${r[0]}|${r[4]}`)).size)
			},
			{ label: text('explorer.brands'), value: $fmt.number(new Set(rows.map((r) => r[5])).size) },
			{ label: text('explorer.seasons'), value: $fmt.number(new Set(rows.map((r) => r[2])).size) }
		];
	});

	const years = $derived.by(() => {
		const byYear: Record<number, number[]> = {};
		for (const i of found) (byYear[logos.rows[i][2]] ??= []).push(i);
		return Object.entries(byYear)
			.map(([year, items]) => ({ year: Number(year), items }))
			.sort((a, z) => z.year - a.year);
	});
</script>

<div class="flex h-full flex-col border border-base-300 bg-base-100/92 shadow-xl backdrop-blur-sm">
	<div class="flex items-start gap-3 border-b border-base-300 px-3 py-2">
		<dl class="flex flex-1 flex-wrap gap-x-8 gap-y-1">
			{#each stats as stat (stat.label)}
				<div class="flex flex-col-reverse justify-end">
					<dd class="text-lg leading-tight font-bold tabular-nums">{stat.value}</dd>
					<dt class="text-xs text-base-content/60">{stat.label}</dt>
				</div>
			{/each}
			<div class="flex flex-col-reverse justify-end">
				<dd class="flex flex-wrap items-center gap-x-2 text-lg leading-tight font-bold">
					{countries
						.slice(0, SHOWN)
						.map((c) => c.name)
						.join(', ')}
					{#if countries.length > SHOWN}
						<!-- la lista completa aparece al pasar el mouse o al enfocarlo -->
						<span class="group relative">
							<button
								type="button"
								class="badge cursor-pointer badge-ghost badge-sm font-bold"
								aria-describedby="{id}-countries"
							>
								+{countries.length - SHOWN}
							</button>
							<span
								id="{id}-countries"
								role="tooltip"
								class="invisible absolute top-full left-1/2 z-40 mt-1 flex w-max -translate-x-1/2 flex-col gap-0.5 border border-base-300 bg-base-200 px-3 py-2 text-xs font-normal shadow-lg group-focus-within:visible group-hover:visible"
							>
								{#each countries as country (country.name)}
									<span class="flex justify-between gap-4">
										{country.name}
										<span class="text-base-content/60 tabular-nums">{$fmt.number(country.n)}</span>
									</span>
								{/each}
							</span>
						</span>
					{/if}
				</dd>
				<dt class="text-xs text-base-content/60">{text('explorer.countries')}</dt>
			</div>
		</dl>
		<button
			type="button"
			class="btn btn-square btn-ghost btn-sm"
			aria-label={text('explorer.close')}
			onclick={onclose}>×</button
		>
	</div>

	<div bind:this={body} class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3">
		{#each years as { year, items } (year)}
			<h5 class="mt-3 mb-1 text-sm font-bold tabular-nums">
				{year} <span class="text-base-content/50">· {items.length}</span>
			</h5>
			<ul class="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-2">
				{#each items as i (i)}
					{@const [country, , , season, team, brand, region, logo] = logos.rows[i]}
					<li class="flex flex-col items-center gap-1 border border-base-300 p-2 text-center">
						<img
							src="{base}/logos/{logo}.webp"
							alt={brand}
							class="h-14 w-full object-contain"
							loading="lazy"
						/>
						<span class="text-xs leading-tight font-semibold">{team}</span>
						<span class="text-[11px] leading-tight text-base-content/60">
							{dataName('country', country)} · {season} · {dataName('region', region)}
						</span>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="py-6 text-center text-sm text-base-content/60">{text('explorer.nothing')}</p>
		{/each}
	</div>
</div>
