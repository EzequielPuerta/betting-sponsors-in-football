<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import { useData, useText } from '../text';
	import { fmt } from '$lib/utils/format';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const countries = $derived($dataStore.global!.countriesWithout);

	// las tarjetas se reparten todo el ancho, sean las que sean (clases completas para que Tailwind las encuentre)
	const COLUMNS: Record<number, string> = {
		1: 'grid-cols-1',
		2: 'grid-cols-2',
		3: 'md:grid-cols-3',
		4: 'grid-cols-2 md:grid-cols-4'
	};
</script>

<figure class="font-sans">
	<figcaption class="mb-4">
		<h4 class="text-xl font-bold">{text('without.title', { n: countries.length })}</h4>
		<p class="text-sm text-base-content/60">{text('without.text')}</p>
	</figcaption>
	<ul class="grid gap-4 {COLUMNS[countries.length] ?? 'md:grid-cols-3'}">
		{#each countries as item (item.country)}
			<li class="flex flex-col gap-2 border-t-4 border-primary bg-base-200 p-4 text-center">
				<p class="text-left font-semibold">{dataName('country', item.country)}</p>
				<span class="text-3xl font-extrabold whitespace-nowrap tabular-nums md:text-4xl">
					{text('common.count', { bet: 0, kits: $fmt.number(item.kits) })}
				</span>
				<div class="divider my-1 text-xs text-base-content/60">
					{text('regulations.shirtsIn')}
				</div>
				<span class="text-sm tabular-nums">{item.from} → {item.to}</span>
				<span class="text-sm text-base-content/70">
					{text(item.teams === 1 ? 'common.team' : 'common.teams', { n: item.teams })}
				</span>
			</li>
		{/each}
	</ul>
</figure>
