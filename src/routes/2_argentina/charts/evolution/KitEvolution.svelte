<script lang="ts">
	import { onMount } from 'svelte';
	import { dataStore } from '$lib/stores/dataStore';
	import { isMobile } from '$lib/stores/device';
	import { t, td } from '../../text';
	import FilterStats from './FilterStats.svelte';
	import KitButton from './KitButton.svelte';
	import KitFilter from './KitFilter.svelte';
	import { filterColor, KIND_COLORS, kitKind, matching } from './kinds';
	import KitModal from './KitModal.svelte';
	import TeamFacets from './TeamFacets.svelte';
	import TeamFilter from './TeamFilter.svelte';
	import YearCount from './YearCount.svelte';

	// el texto solo se muestra con los datos ya cargados
	const history = $derived($dataStore.argentinaKits!);

	/** Orden dentro de cada año: primero online, despues tradicionales y el resto */
	const RANK = { online: 0, traditional: 1, none: 2 } as const;
	/** Alto que ocupan en cada columna los rotulos de arriba y el año */
	const LABELS = 52;
	/** Separacion entre columnas */
	const GAP = 10;

	/** Rubro o marca elegida en el desplegable ('' = vista original, por casas de apuestas) */
	let chosen = $state('');
	/** Club que se mira año por año ('' = todos) */
	let chosenTeam = $state('');
	// en celular no hay desplegables: queda el grafico original
	const filter = $derived($isMobile ? '' : chosen);
	const team = $derived($isMobile ? '' : chosenTeam);
	const selectedColor = $derived(filter ? filterColor(history.kits, filter) : '');

	/** Con que color se destaca cada camiseta (null = gris) */
	const colors = $derived(
		history.kits.map((kit) => {
			if (filter) return matching(kit, filter).length ? selectedColor : null;
			const kind = kitKind(kit);
			return kind ? KIND_COLORS[kind] : null;
		})
	);

	const years = $derived.by(() => {
		const byYear: Record<number, number[]> = {};
		history.kits.forEach((kit, i) => (byYear[kit.year] ??= []).push(i));
		// lo destacado queda abajo, junto; sin filtro, primero online y despues tradicionales
		const rank = (i: number) => {
			if (filter) return colors[i] ? 0 : 1;
			return RANK[kitKind(history.kits[i]) ?? 'none'];
		};
		return Object.entries(byYear)
			.sort(([a], [z]) => Number(a) - Number(z))
			.map(([year, items]) => ({
				year: Number(year),
				items: [...items].sort((a, z) => rank(a) - rank(z)),
				online: items.filter((i) => kitKind(history.kits[i]) === 'online').length,
				traditional: items.filter((i) => kitKind(history.kits[i]) === 'traditional').length,
				selected: filter ? { n: items.filter((i) => colors[i]).length, color: selectedColor } : null
			}));
	});

	/** Lo que lista el tooltip: las casas de apuestas, y lo elegido en el desplegable */
	const tipBrands = (kit: (typeof history.kits)[number]) => {
		const brands = [...(filter ? matching(kit, filter) : []), ...kit.brands.filter((b) => b.bet)];
		// una marca que aparece en varias partes de la camiseta se nombra una sola vez
		return brands.filter((b, i) => brands.findIndex((x) => x.name === b.name) === i);
	};

	let width = $state(0);
	let height = $state(0);

	/** En escritorio: cuantas camisetas van por fila en cada año para que se vean lo mas grandes posible */
	const layout = $derived.by(() => {
		const tallest = Math.max(1, ...years.map((y) => y.items.length));
		const column = (width - GAP * (years.length - 1)) / Math.max(years.length, 1);
		const ratio = history.tile[0] / history.tile[1];
		let best = { perRow: 2, size: 0 };
		for (let perRow = 1; perRow <= 4; perRow++) {
			const rows = Math.ceil(tallest / perRow);
			// el marco de cada miniatura suma unos pixeles de alto
			const size = Math.min(column / perRow, ((height - LABELS) / rows - 4) * ratio);
			if (size > best.size) best = { perRow, size };
		}
		return best;
	});

	let gallery = $state<number[]>([]);
	let position = $state<number | null>(null);
	let tip = $state<{ index: number; x: number; y: number } | null>(null);

	function open(items: number[], i: number) {
		tip = null;
		gallery = items;
		position = i;
	}

	function show(target: HTMLElement, index: number) {
		const box = target.getBoundingClientRect();
		const x = Math.max(90, Math.min(box.x + box.width / 2, window.innerWidth - 90));
		tip = { index, x, y: box.y };
	}

	onMount(() => {
		const hide = () => (tip = null);
		window.addEventListener('scroll', hide, { passive: true });
		return () => window.removeEventListener('scroll', hide);
	});
</script>

{#snippet kit(items: number[], index: number, i: number)}
	<KitButton
		{history}
		{index}
		color={colors[index]}
		onopen={() => open(items, i)}
		onshow={(target) => show(target, index)}
		onhide={() => (tip = null)}
	/>
{/snippet}

<!-- En escritorio ocupa la pantalla y la pagina "engancha" al llegar; en celular, un año por fila -->
<figure
	class="flex flex-col px-4 font-sans {$isMobile
		? 'mt-10 py-6'
		: 'mt-32 h-dvh snap-start pt-4 pb-9'}"
>
	<!-- margen derecho: ahi esta el selector de idioma -->
	<figcaption class="mb-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pr-28">
		<!-- se achica antes de mandar los porcentajes abajo: quedan a la derecha salvo en pantallas angostas -->
		<div class="min-w-0 flex-1 basis-136">
			<h4 class="text-xl font-bold">{$t('evolution.title')}</h4>
			<p class="text-sm text-base-content/60">
				{#if team}
					{$t('evolution.team.unit', { team })}
				{:else}
					{$t(filter ? 'evolution.unitFiltered' : 'evolution.unit')}
				{/if}
			</p>
			<ul class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
				{#if filter}
					<li class="flex items-center gap-1.5">
						<span class="size-3" style:background-color={selectedColor}></span>
						{filter.startsWith('r:') ? $td('industry', filter.slice(2)) : filter.slice(2)}
					</li>
					<li class="flex items-center gap-1.5">
						<span class="size-3 bg-base-content/25"></span>
						{$t('evolution.filter.rest')}
					</li>
				{:else}
					{#each ['online', 'traditional'] as const as kind (kind)}
						<li class="flex items-center gap-1.5">
							<span class="size-3" style:background-color={KIND_COLORS[kind]}></span>
							{$t(`evolution.legend.${kind}`)}
						</li>
					{/each}
					<li class="flex items-center gap-1.5">
						<span class="size-3 bg-base-content/25"></span>
						{$t('evolution.legend.none')}
					</li>
				{/if}
			</ul>
			{#if !$isMobile}
				<div class="mt-2 flex flex-wrap gap-x-6 gap-y-2">
					<KitFilter kits={history.kits} bind:value={chosen} />
					<TeamFilter kits={history.kits} bind:value={chosenTeam} />
				</div>
			{/if}
		</div>
		{#if filter}
			<FilterStats kits={history.kits} {filter} {team} color={selectedColor} />
		{/if}
	</figcaption>

	{#if $isMobile}
		<ol class="flex flex-col">
			{#each years as row (row.year)}
				<li class="grid grid-cols-[3rem_1fr] gap-2 border-t border-base-300 py-2">
					<div class="flex flex-col text-xs leading-tight font-bold tabular-nums">
						<span class="text-sm">{row.year}</span>
						<YearCount
							online={row.online}
							traditional={row.traditional}
							total={row.items.length}
							selected={row.selected}
						/>
					</div>
					<div class="grid grid-cols-10 content-start">
						{#each row.items as index, i (index)}
							{@render kit(row.items, index, i)}
						{/each}
					</div>
				</li>
			{/each}
		</ol>
	{:else}
		<div class="min-h-0 flex-1" bind:clientWidth={width} bind:clientHeight={height}>
			{#if width && height && team}
				<TeamFacets
					{history}
					{team}
					years={years.map((y) => y.year)}
					{filter}
					{selectedColor}
					{height}
					onopen={open}
				/>
			{:else if width && height}
				<div class="flex h-full items-end" style:gap="{GAP}px">
					{#each years as column (column.year)}
						<div class="flex min-w-0 flex-1 flex-col items-center">
							<p
								class="mb-1 flex flex-col items-center text-[11px] leading-tight font-bold tabular-nums"
							>
								<YearCount
									online={column.online}
									traditional={column.traditional}
									total={column.items.length}
									selected={column.selected}
								/>
							</p>
							<!-- se apilan desde abajo -->
							<div
								class="flex flex-wrap-reverse justify-center"
								style:width="{layout.size * layout.perRow}px"
							>
								{#each column.items as index, i (index)}
									<div style:width="{layout.size}px">
										{@render kit(column.items, index, i)}
									</div>
								{/each}
							</div>
							<p
								class="mt-1 w-full border-t border-base-300 pt-0.5 text-center text-[11px] text-base-content/70 tabular-nums"
							>
								{column.year}
							</p>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	{/if}

	{#if tip}
		{@const hovered = history.kits[tip.index]}
		<div
			class="pointer-events-none fixed z-50 w-44 -translate-x-1/2 -translate-y-full border border-base-300 bg-base-200 px-2 py-1 text-center text-xs shadow-lg"
			style:left="{tip.x}px"
			style:top="{tip.y - 12}px"
		>
			<p class="font-bold">{hovered.team} · {hovered.year}</p>
			{#each tipBrands(hovered) as brand (brand.name)}
				<p style:color={brand.bet ? KIND_COLORS[brand.bet] : selectedColor}>{brand.name}</p>
			{/each}
		</div>
	{/if}
</figure>

<KitModal {history} {gallery} bind:position />
