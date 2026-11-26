<script lang="ts">
	import Rich from '$lib/components/Rich.svelte';
	import { t } from '$lib/i18n';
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
	<h2 class="text-3xl leading-tight md:text-5xl">
		<Rich html={$t('results.headline', { withBet, max: MAX_PICKS })} />
	</h2>
	{#if sightings > 0}
		<p class="prose-story text-base-content/80">
			<Rich
				html={$t('results.sightings', {
					sightings,
					brands: distinctBrands.length,
					names: $fmt.list(distinctBrands)
				})}
			/>
		</p>
	{:else}
		<p class="prose-story text-base-content/80">{$t('results.noBet')}</p>
	{/if}
</div>
