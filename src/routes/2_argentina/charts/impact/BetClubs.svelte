<script lang="ts">
	import { base } from '$app/paths';
	import KitLink from '$lib/components/KitLink.svelte';
	import { t, td } from '../../text';
	import type { SponsorRow, Team } from '$lib/types/match';

	let {
		width,
		height,
		teams,
		sponsors
	}: {
		width: number;
		height: number;
		teams: Team[];
		sponsors: SponsorRow[];
	} = $props();

	/** Los clubes con casa de apuestas, con la marca y la zona de la camiseta donde aparece */
	const clubs = $derived(
		teams
			.filter((team) => team.betBrands.length > 0)
			.map((team) => ({
				team,
				brands: team.betBrands.map((b) => ({
					name: b.name,
					regions: sponsors
						.filter((s) => s.teamId === team.id && s.sponsor === b.name)
						.map((s) => s.region)
				}))
			}))
	);

	const narrow = $derived(width < 560);
</script>

<!-- en el celular las filas se reparten el alto disponible: entran los diez sin desplazar -->
<div
	class="grid {narrow ? 'gap-1.5 pt-11 pb-8' : 'content-center gap-3 overflow-auto'}"
	style:width="{width}px"
	style:height="{height}px"
	style:grid-template-columns="repeat({narrow ? 2 : 5}, minmax(0, 1fr))"
	style:grid-template-rows={narrow
		? `repeat(${Math.ceil(clubs.length / 2)}, minmax(0, 1fr))`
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
			</div>
			<div class="flex max-w-full items-center {narrow ? 'gap-1' : 'gap-1.5'}">
				<img
					src="{base}/{team.crest}"
					alt=""
					class="object-contain {narrow ? 'size-3.5' : 'size-5'}"
				/>
				<span class="leading-tight font-semibold {narrow ? 'truncate text-[11px]' : 'text-xs'}"
					>{team.name}</span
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
