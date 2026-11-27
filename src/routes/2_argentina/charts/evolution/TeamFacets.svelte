<script lang="ts">
	import { base } from '$app/paths';
	import type { KitHistory, SeasonKit } from '$lib/types/kits';
	import { t } from '../../text';
	import { KIND_COLORS, matching } from './kinds';

	/**
	 * Un club año por año: una faceta por temporada con la foto, las marcas recuadradas y sus nombres.
	 * Todo entra en el alto disponible: las fotos se achican segun cuantas marcas haya que listar en cada fila.
	 */
	let {
		history,
		team,
		years,
		filter,
		selectedColor,
		height,
		onopen
	}: {
		history: KitHistory;
		team: string;
		/** Todos los años del grafico, tambien los que el club no tiene camiseta */
		years: number[];
		/** Rubro o marca destacada ('' = casas de apuestas) */
		filter: string;
		selectedColor: string;
		/** Alto disponible, en pixeles */
		height: number;
		/** Abrir la camiseta `position` de las del club */
		onopen: (items: number[], position: number) => void;
	} = $props();

	const COLUMNS = 9;
	/** Alturas en pixeles: el año, cada renglon de marca y la separacion entre filas */
	const TITLE = 18;
	const LINE = 15;
	const GAP = 12;

	type Brand = SeasonKit['brands'][number];

	const items = $derived(history.kits.flatMap((kit, i) => (kit.team === team ? [i] : [])));

	/** De que color se destaca una marca (null = ninguno) */
	const colorOf = (kit: SeasonKit, brand: Brand) => {
		if (filter) return matching(kit, filter).includes(brand) ? selectedColor : null;
		return brand.bet ? KIND_COLORS[brand.bet] : null;
	};

	const facets = $derived(
		years.map((year) => {
			const position = items.findIndex((i) => history.kits[i].year === year);
			if (position < 0) return { year, position, kit: null, brands: [], names: [], match: false };
			const kit = history.kits[items[position]];
			const brands = kit.brands
				.map((brand) => ({ ...brand, color: colorOf(kit, brand) }))
				// primero lo destacado
				.sort((a, z) => Number(Boolean(z.color)) - Number(Boolean(a.color)));
			// en la foto van todos los recuadros; en la lista, cada marca una sola vez (con lo destacado, si lo tiene)
			const names = brands.filter((b, i) => brands.findIndex((x) => x.name === b.name) === i);
			return { year, position, kit, brands, names, match: brands.some((b) => b.color) };
		})
	);

	/** Alto de foto que permite que entren todas las filas */
	const photo = $derived.by(() => {
		const rows = Math.ceil(facets.length / COLUMNS);
		let text = GAP * (rows - 1);
		for (let row = 0; row < rows; row++) {
			const slice = facets.slice(row * COLUMNS, (row + 1) * COLUMNS);
			text += TITLE + LINE * Math.max(1, ...slice.map((f) => f.names.length));
		}
		return Math.max(40, Math.floor((height - text) / rows));
	});

	const percent = (value: number) => `${value * 100}%`;
</script>

<ol
	class="grid content-center gap-x-2"
	style:height="{height}px"
	style:row-gap="{GAP}px"
	style:grid-template-columns="repeat({COLUMNS}, minmax(0, 1fr))"
>
	{#each facets as facet (facet.year)}
		<li class="flex min-w-0 flex-col">
			<p
				class="border-b border-base-300 text-center text-[11px] font-bold tabular-nums"
				style:height="{TITLE}px"
			>
				{facet.year}
			</p>
			{#if facet.kit}
				<button
					type="button"
					class="flex cursor-pointer flex-col {filter && !facet.match ? 'opacity-40' : ''}"
					aria-label={$t('evolution.open', { team: facet.kit.team, year: facet.year })}
					onclick={() => onopen(items, facet.position)}
				>
					<span class="flex items-center justify-center" style:height="{photo}px">
						<!-- las cajas van en porcentajes de la foto, asi que el marco mide lo mismo que ella -->
						<span class="relative block max-w-full">
							<img
								loading="lazy"
								src="{base}/{facet.kit.image}"
								alt={$t('kit.alt', { name: facet.kit.team })}
								class="block h-auto w-auto max-w-full"
								style:max-height="{photo}px"
							/>
							{#each facet.brands as brand (brand.name + brand.region)}
								<span
									class="absolute block border {brand.color
										? 'z-10 border-2'
										: 'border-neutral-500/70'}"
									style:border-color={brand.color}
									style:left={percent(brand.box[0])}
									style:top={percent(brand.box[1])}
									style:width={percent(brand.box[2] - brand.box[0])}
									style:height={percent(brand.box[3] - brand.box[1])}
								></span>
							{/each}
						</span>
					</span>
					{#each facet.names as brand (brand.name)}
						<span
							class="block w-full truncate text-center text-[11px] {brand.color
								? 'font-bold'
								: 'text-base-content/70'}"
							style:line-height="{LINE}px"
							style:color={brand.color}
							title={brand.name}
						>
							{brand.name}
						</span>
					{:else}
						<span
							class="block text-center text-[11px] text-base-content/40"
							style:line-height="{LINE}px"
						>
							{$t('evolution.team.noBrands')}
						</span>
					{/each}
				</button>
			{:else}
				<p
					class="flex items-center justify-center text-center text-[11px] text-base-content/30"
					style:height="{photo}px"
				>
					{$t('evolution.team.noKit')}
				</p>
			{/if}
		</li>
	{/each}
</ol>
