<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import { useData, useText } from '../text';
	import { fmt } from '$lib/utils/format';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const brands = $derived($dataStore.global!.topBrands);

	const max = $derived(Math.max(1, ...brands.map((b) => b.kits)));
</script>

<figure class="font-sans">
	<figcaption class="mb-4">
		<h4 class="text-xl font-bold">{text('brands.title')}</h4>
		<p class="text-sm text-base-content/60">{text('brands.unit')}</p>
	</figcaption>
	<ol class="flex flex-col gap-2">
		{#each brands as brand, i (brand.name)}
			<li class="grid grid-cols-[1.5rem_1fr_3rem] items-center gap-2">
				<span class="text-right text-sm text-base-content/50 tabular-nums">{i + 1}</span>
				<div>
					<div class="flex flex-wrap items-baseline gap-x-2">
						<span class="font-bold">{brand.name}</span>
						<span class="text-xs text-base-content/60">
							{$fmt.list(brand.countries.map((c) => dataName('country', c)))} · {text(
								brand.teams === 1 ? 'common.team' : 'common.teams',
								{ n: brand.teams }
							)}
						</span>
					</div>
					<div class="mt-1 h-2 bg-primary" style:width="{(brand.kits / max) * 100}%"></div>
				</div>
				<span class="text-right text-lg font-extrabold tabular-nums">{brand.kits}</span>
			</li>
		{/each}
	</ol>
</figure>
