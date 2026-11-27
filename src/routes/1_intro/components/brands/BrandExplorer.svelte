<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import Combobox from '$lib/components/Combobox.svelte';
	import { t } from '$lib/i18n';
	import type { BetLogos, World } from '$lib/types/brands';
	import { fmt } from '$lib/utils/format';
	import { useData, useText } from '../../text';
	import BrandResults from './BrandResults.svelte';
	import Globe from './Globe.svelte';

	/** Buscador de marcas de apuestas online por pais y division, sobre un planeta que gira */
	const text = useText();
	const dataName = useData();

	let section = $state<HTMLElement>();
	let logos = $state<BetLogos>();
	let world = $state<World>();
	let visible = $state(false);
	let failed = $state(false);

	let country = $state('');
	let division = $state('');
	let brand = $state('');

	// la pagina puede tener barra de desplazamiento: se mide el ancho real
	let width = $state(0);
	let height = $state(0);

	const open = $derived(Boolean(country || brand));

	const matches = (row: BetLogos['rows'][number], skip?: 'country' | 'division' | 'brand') =>
		(skip === 'country' || !country || row[0] === country) &&
		(skip === 'division' || !division || String(row[1]) === division) &&
		(skip === 'brand' || !brand || row[5] === brand);

	const found = $derived(
		logos && open ? logos.rows.flatMap((row, i) => (matches(row) ? [i] : [])) : []
	);

	/** Opciones de un filtro con cuantos casos tiene cada una, respetando los otros dos */
	function options(
		skip: 'country' | 'division' | 'brand',
		value: (row: BetLogos['rows'][number]) => string,
		label: (value: string) => string
	) {
		const counts: Record<string, number> = {};
		for (const row of logos?.rows ?? []) {
			if (matches(row, skip)) counts[value(row)] = (counts[value(row)] ?? 0) + 1;
		}
		return Object.entries(counts)
			.sort((a, z) => z[1] - a[1] || a[0].localeCompare(z[0]))
			.map(([key, n]) => ({
				value: key,
				label: label(key),
				search: key,
				detail: $fmt.number(n)
			}));
	}

	const countries = $derived([
		{
			options: options(
				'country',
				(r) => r[0],
				(v) => dataName('country', v)
			)
		}
	]);
	const divisions = $derived([
		{
			options: options(
				'division',
				(r) => String(r[1]),
				(v) => text(`explorer.division${v}`)
			).sort((a, z) => a.value.localeCompare(z.value))
		}
	]);
	const brands = $derived([
		{
			options: options(
				'brand',
				(r) => r[5],
				(v) => v
			)
		}
	]);

	/** Camisetas con apuestas de cada pais, con la division y la marca elegidas */
	const kitsByCountry = $derived.by(() => {
		const kits: Record<string, string[]> = {};
		for (const row of logos?.rows ?? []) {
			if (matches(row, 'country')) (kits[row[0]] ??= []).push(`${row[1]}|${row[2]}|${row[4]}`);
		}
		return Object.fromEntries(Object.entries(kits).map(([name, all]) => [name, new Set(all).size]));
	});

	/** El que mas camisetas tiene va pleno y los demas en proporcion (con un piso para que se vean) */
	const MIN_OPACITY = 0.2;

	/**
	 * Se colorea el pais elegido (con solo una marca, todos los paises donde aparecio): {pais: opacidad}
	 */
	const highlighted = $derived.by(() => {
		if (!open) return {};
		const max = Math.max(1, ...Object.values(kitsByCountry));
		return Object.fromEntries(
			Object.entries(kitsByCountry)
				.filter(([name]) => !country || name === country)
				.map(([name, n]) => [name, Math.max(MIN_OPACITY, n / max)])
		);
	});

	/** El planeta: mas alto que la pantalla (con zoom), pero se llegan a ver sus costados */
	const size = $derived(Math.round(Math.max(width * 0.86, height * 1.45)));
	const wide = $derived(width >= 1024);
	const panel = $derived(wide ? Math.min(832, width - 440) : width - 16);

	/** Cuanto se gira de mas para correr el pais: poco, si no se ve aplastado contra el borde */
	const SIDE_TURN = 22;

	/**
	 * Hacia donde mira el planeta y cuanto se lo corre. El listado tapa el centro: el pais tiene que quedar a su
	 * izquierda (o arriba, en pantallas angostas).
	 */
	const aim = $derived.by((): { target: [number, number] | null; shift: number } => {
		const free = { target: null, shift: 0 };
		if (!logos || !found.length) return free;
		const counts: Record<string, number> = {};
		for (const i of found) counts[logos.rows[i][0]] = (counts[logos.rows[i][0]] ?? 0) + 1;
		const main = country || Object.entries(counts).sort((a, z) => z[1] - a[1])[0]?.[0];
		const center = main ? logos.centers[main] : undefined;
		if (!center) return free;
		const radius = size / 2;
		if (!wide) {
			const south = (Math.asin(Math.min(0.97, (height * 0.22) / radius)) * 180) / Math.PI;
			return { target: [center[0], center[1] - south], shift: 0 };
		}
		// del centro de la pantalla al centro del margen izquierdo: parte lo hace el giro y el resto, correrlo
		const wanted = (panel + (width - panel) / 2) / 2;
		const turned =
			radius * Math.cos((center[1] * Math.PI) / 180) * Math.sin((SIDE_TURN * Math.PI) / 180);
		return {
			target: [center[0] + SIDE_TURN, center[1]],
			shift: Math.round(Math.max(0, wanted - turned))
		};
	});

	function clear() {
		country = '';
		brand = '';
	}

	async function fetchData() {
		failed = false;
		try {
			const [a, b] = await Promise.all(
				['bet_logos', 'world'].map(async (name) => {
					const response = await fetch(`${base}/data/${name}.json`);
					if (!response.ok) throw new Error(`${response.status} ${name}.json`);
					return response.json();
				})
			);
			logos = a;
			world = b;
		} catch (error) {
			console.error(error);
			failed = true;
		}
	}

	onMount(() => {
		// los datos se piden recien cuando la seccion esta cerca
		const load = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				load.disconnect();
				fetchData();
			},
			{ rootMargin: '150% 0px' }
		);
		const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
		load.observe(section!);
		watch.observe(section!);

		const measure = () => (width = document.documentElement.clientWidth);
		measure();
		window.addEventListener('resize', measure);
		return () => {
			load.disconnect();
			watch.disconnect();
			window.removeEventListener('resize', measure);
		};
	});
</script>

<!-- sale de la columna de texto: ocupa todo el ancho y el alto, y la pagina "engancha" al llegar -->
<div
	bind:this={section}
	bind:clientHeight={height}
	class="relative mt-32 mb-24 h-dvh snap-start overflow-hidden font-sans"
	style:width={width ? `${width}px` : undefined}
	style:margin-left={width ? `calc(50% - ${width / 2}px)` : undefined}
>
	{#if world && size}
		<div
			class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-[margin] duration-1000 motion-reduce:transition-none"
			style:margin-left="{-aim.shift}px"
			style:width="{size}px"
			style:height="{size}px"
		>
			<Globe {world} {size} {highlighted} target={aim.target} active={visible} />
		</div>
	{/if}

	<div class="relative flex h-full flex-col gap-3 px-2 pt-3 pb-10 md:px-4">
		<!-- margen derecho: ahi esta el selector de idioma -->
		<div class="relative z-30 flex flex-col gap-2">
			<div class="pr-28">
				<h4 class="text-xl font-bold">{text('explorer.title')}</h4>
				<p class="text-sm text-base-content/60">{text('explorer.unit')}</p>
			</div>
			<div class="flex flex-wrap gap-x-6 gap-y-2">
				<Combobox
					groups={countries}
					bind:value={country}
					class="w-48"
					label={text('explorer.country')}
					placeholder={text('explorer.all')}
					clearLabel={text('explorer.clear')}
					emptyLabel={text('explorer.empty')}
				/>
				<Combobox
					groups={divisions}
					bind:value={division}
					class="w-40"
					label={text('explorer.division')}
					placeholder={text('explorer.all')}
					clearLabel={text('explorer.clear')}
					emptyLabel={text('explorer.empty')}
				/>
				<Combobox
					groups={brands}
					bind:value={brand}
					class="w-56"
					label={text('explorer.brand')}
					placeholder={text('explorer.all')}
					clearLabel={text('explorer.clear')}
					emptyLabel={text('explorer.empty')}
				/>
			</div>
		</div>

		{#if failed}
			<div class="m-auto flex flex-col items-center gap-3 text-center" role="alert">
				<p>{$t('error.data.title')}</p>
				<button type="button" class="btn btn-primary btn-sm" onclick={fetchData}>
					{$t('error.retry')}
				</button>
			</div>
		{:else if open && logos}
			<div
				class="mx-auto min-h-0 w-full flex-1 {wide ? '' : 'mt-[22dvh]'}"
				style:max-width="{panel}px"
			>
				<BrandResults {logos} {found} onclose={clear} />
			</div>
		{:else}
			<p class="mt-auto self-center bg-base-100/80 px-3 py-1 text-sm">{text('explorer.hint')}</p>
		{/if}
	</div>
</div>
