<script lang="ts">
	import Combobox from '$lib/components/Combobox.svelte';
	import { MIN_KITS_PER_YEAR } from '$lib/constants/kits';
	import { dataStore } from '$lib/stores/dataStore';
	import BanChart from '../charts/BanChart.svelte';
	import { t } from '../text';
	import Survivors from './Survivors.svelte';

	/** El mismo grafico para cualquiera de los paises que miramos */
	let chosen = $state('Alemania');
	// si se borra la seleccion para buscar otro, queda a la vista el ultimo
	let country = $state('Alemania');
	$effect(() => {
		if (chosen) country = chosen;
	});

	const groups = $derived([
		{
			options: [...new Set($dataStore.global!.bans.series.map((s) => s.country))]
				.map((value) => ({ value, label: $t(`country.${value}`), search: value }))
				.sort((a, z) => a.label.localeCompare(z.label))
		}
	]);
</script>

<div class="flex flex-col gap-3 font-sans">
	<div class="px-2">
		<Combobox
			{groups}
			bind:value={chosen}
			label={$t('explorer.country')}
			placeholder={$t('explorer.search')}
			clearLabel={$t('explorer.clear')}
			emptyLabel={$t('explorer.empty')}
		/>
	</div>
	<BanChart {country} fit={false} />
	<p class="px-2 text-xs text-base-content/60">{$t('explorer.note', { min: MIN_KITS_PER_YEAR })}</p>
	<div class="px-2">
		<Survivors {country} />
	</div>
</div>
