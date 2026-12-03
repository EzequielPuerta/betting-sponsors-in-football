<script lang="ts">
	import { base } from '$app/paths';
	import KitLink from '$lib/components/KitLink.svelte';
	import { t, td } from '../../text';
	import type { SponsorRow, Team } from '$lib/types/match';

	let {
		width,
		height,
		teams,
		sponsors,
		scope = 'chest'
	}: {
		width: number;
		height: number;
		teams: Team[];
		sponsors: SponsorRow[];
		/** `chest`: clubes con una casa de apuestas en el pecho; `other`: los que la llevan solo en otras zonas */
		scope?: 'chest' | 'other';
	} = $props();

	/** Los clubes con casa de apuestas, con la marca y la zona de la camiseta donde aparece */
	const clubs = $derived(
		teams
			.filter((team) => {
				const onChest = sponsors.some(
					(s) => s.teamId === team.id && s.isBet && s.region.split(',').includes('pecho')
				);
				return team.betBrands.length > 0 && onChest === (scope === 'chest');
			})
			.map((team) => ({
				team,
				brands: team.betBrands.map((b) => ({
					name: b.name,
					zoom: b.zoom ?? [],
					regions: sponsors
						.filter((s) => s.teamId === team.id && s.sponsor === b.name)
						.flatMap((s) => s.region.split(','))
				}))
			}))
	);

	const narrow = $derived(width < 560);
	// los clubes con la marca fuera del pecho llevan un detalle ampliado de cada logo, que es chico
	const zoomed = $derived(scope === 'other');
	// en el celular esos pocos clubes van uno arriba del otro
	const columns = $derived(narrow ? (zoomed ? 1 : 2) : Math.min(5, clubs.length));
</script>

<!-- en el celular las filas se reparten el alto disponible: entran los diez sin desplazar -->
<div
	class="grid {narrow
		? (clubs.length > 4 ? 'gap-1.5' : 'content-start gap-1.5') + ' pt-11 pb-8'
		: 'content-center gap-3 overflow-auto'}"
	style:width="{width}px"
	style:height="{height}px"
	style:grid-template-columns="repeat({columns}, minmax(0, 1fr))"
	style:grid-template-rows={narrow
		? `repeat(${Math.ceil(clubs.length / columns)}, minmax(0, ${clubs.length > 4 ? '1fr' : zoomed ? '20rem' : '15rem'}))`
		: undefined}
>
	{#each clubs as { team, brands } (team.id)}
		<article
			class="flex min-h-0 flex-col items-center border border-base-300 bg-base-100 font-sans {narrow
				? 'gap-0.5 p-1'
				: 'gap-1.5 p-2'}"
		>
			<div class="relative w-full {narrow ? 'min-h-0 flex-1' : ''}">
				<img
					src="{base}/{team.kit}"
					alt={$t('kit.alt', { name: team.name })}
					class="object-contain {narrow ? 'absolute inset-0 size-full' : 'aspect-square w-full'}"
				/>
				<KitLink url={team.kitUrl} archive={team.kitArchive} />
				{#if zoomed}
					<!-- detalle de los logos, ampliados: en la foto se ven muy chicos -->
					<div
						class="pointer-events-none absolute inset-x-12 bottom-2 flex items-end justify-center gap-1.5"
					>
						{#each brands.flatMap((brand) => brand.zoom) as src (src)}
							<img
								src="{base}/{src}"
								alt=""
								class="max-h-24 min-w-0 border-2 border-primary bg-white object-contain shadow-lg {narrow
									? 'max-h-16'
									: ''}"
							/>
						{/each}
					</div>
				{/if}
			</div>
			<div class="flex max-w-full items-center {narrow ? 'gap-1' : 'gap-1.5'}">
				<img
					src="{base}/{team.crest}"
					alt=""
					class="object-contain {narrow ? 'size-3.5' : 'size-5'}"
				/>
				<span
					class="line-clamp-2 leading-tight font-semibold {narrow ? 'text-[11px]' : 'text-xs'}"
					title={team.name}>{team.name}</span
				>
			</div>
			{#each brands as brand (brand.name)}
				<span
					class="bg-primary font-bold text-primary-content {narrow
						? 'px-1.5 text-[10px] leading-4'
						: 'px-2 py-0.5 text-xs'}">{brand.name}</span
				>
				<!-- en el celular no hay lugar para la zona: el texto del paso ya la cuenta -->
				{#if !narrow}
					<span class="text-[11px] text-base-content/60"
						>{brand.regions.map((region) => $td('region', region)).join(', ') ||
							$td('region', 'pecho')}</span
					>
				{/if}
			{/each}
		</article>
	{/each}
</div>
