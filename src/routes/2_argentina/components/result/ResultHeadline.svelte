<script lang="ts">
	import Rich from '$lib/components/Rich.svelte';
	import { inline } from '$lib/i18n/rich';
	import { t } from '../../text';
	import { fmt } from '$lib/utils/format';
	import { MAX_PICKS } from '$lib/constants/picks';

	let {
		withBet,
		sightings,
		distinctBrands
	}: {
		/** Partidos elegidos con al menos una casa de apuestas */
		withBet: number;
		/** Apariciones totales de marcas de apuestas */
		sightings: number;
		/** Nombres de las casas distintas */
		distinctBrands: string[];
	} = $props();
</script>

<div class="flex max-w-3xl flex-col gap-4">
	<span class="kicker">{$t('results.kicker')}</span>
	<h2 class="text-3xl leading-tight md:text-5xl [&_strong]:font-bold [&_strong]:text-primary">
		<Rich html={inline($t('results.headline', { withBet, max: MAX_PICKS }))} />
	</h2>
	{#if sightings > 0}
		<p class="prose-story text-base-content/80">
			<Rich
				html={inline(
					$t('results.sightings', {
						sightings,
						brandWord: $t(sightings === 1 ? 'results.brandOne' : 'results.brandMany'),
						brands: distinctBrands.length,
						companyWord: $t(
							distinctBrands.length === 1 ? 'results.companyOne' : 'results.companyMany'
						),
						names: $fmt.list(distinctBrands)
					})
				)}
			/>
		</p>
	{:else}
		<p class="prose-story text-base-content/80">{$t('results.noBet')}</p>
	{/if}
</div>
