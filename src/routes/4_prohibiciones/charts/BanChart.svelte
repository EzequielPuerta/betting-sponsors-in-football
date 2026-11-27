<script lang="ts">
	import { base } from '$app/paths';
	import { dataStore } from '$lib/stores/dataStore';
	import { COUNTRIES } from '../countries';
	import { t } from '../text';
	import DivisionChart from './DivisionChart.svelte';

	/**
	 * Camisetas con casa de apuestas online de un pais, año por año, en Primera y en Segunda: en el cuerpo y solo en
	 * la manga, con la marca de cuando llego la medida.
	 */
	let {
		country,
		photo = false,
		fit = true
	}: {
		country: string;
		/** Reemplaza el grafico por la foto de Flamengo */
		photo?: boolean;
		/** Ocupa todo el alto disponible (en el scroll); si no, alto fijo */
		fit?: boolean;
	} = $props();

	/** Solo los paises del relato tienen una medida que marcar */
	const info = $derived(COUNTRIES.find((c) => c.id === country));
	const divisions = $derived(
		[1, 2].map((division) => ({
			division,
			years:
				$dataStore.global!.bans.series.find((s) => s.country === country && s.division === division)
					?.years ?? []
		}))
	);

	let hovered = $state<number | null>(null);
</script>

<figure class="flex w-full flex-col gap-2 px-2 font-sans {fit ? 'h-full justify-center' : 'h-136'}">
	{#if photo}
		<img
			src="{base}/news/flamengo-prohibir-no-es-proteger.png"
			alt={$t('chart.photoAlt')}
			class="min-h-0 max-w-full self-center object-contain"
			style:max-height="80%"
		/>
		<figcaption class="text-center text-sm text-base-content/60">{$t('chart.photo')}</figcaption>
	{:else}
		<!-- todo lo de arriba mide igual en todos los paises: el grafico no se mueve al cambiar -->
		<figcaption>
			<h4 class="text-2xl font-bold">{$t(`country.${country}`)}</h4>
			<p class="text-sm text-base-content/60">{$t('chart.unit')}</p>
			<ul class="mt-1 flex flex-wrap gap-x-4 text-sm">
				<li class="flex items-center gap-1.5">
					<span class="h-1 w-3 bg-primary"></span>{$t('chart.front')}
				</li>
				<li class="flex items-center gap-1.5">
					<span class="h-1 w-3" style:background-color="var(--match-plain)"></span>
					{$t('chart.sleeve')}
				</li>
			</ul>
		</figcaption>

		<div class="flex min-h-0 flex-1 flex-col gap-2 {fit ? 'max-h-152' : ''}">
			{#each divisions as { division, years } (division)}
				<DivisionChart
					{years}
					title={$t(`chart.division${division}`)}
					at={info?.at}
					rule={division === 1 && info ? $t(`rule.${info.rule}`) : ''}
					axis={division === 2}
					bind:hovered
				/>
			{/each}
		</div>
	{/if}
</figure>
