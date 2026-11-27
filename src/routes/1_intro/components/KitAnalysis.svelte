<script lang="ts">
	import KitDetections from '$lib/components/KitDetections.svelte';
	import { ACCENT_COLOR } from '$lib/constants/colors';
	import { t } from '$lib/i18n';
	import { dataStore } from '$lib/stores/dataStore';
	import { useData, useText } from '../text';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const examples = $derived($dataStore.global!.examples);
</script>

<figure class="font-sans">
	<figcaption class="mb-4">
		<h4 class="text-xl font-bold">{text('analysis.title')}</h4>
		<p class="text-sm text-base-content/60">{text('analysis.text')}</p>
	</figcaption>

	<div class="grid gap-4 sm:grid-cols-2">
		{#each examples as example (example.team)}
			<KitDetections
				image={example.image}
				url={example.url}
				archive={example.archive}
				alt={$t('kit.alt', { name: example.team })}
				brands={example.brands.map((brand) => ({
					name: brand.name,
					region: dataName('region', brand.region),
					note: brand.type === 'fabricante' ? text('analysis.maker') : undefined,
					highlight: brand.isBet ? { color: ACCENT_COLOR, label: text('analysis.bet') } : null,
					box: brand.box
				}))}
			>
				{#snippet heading()}
					<h5 class="text-lg font-bold">
						{example.team}
						<span class="text-sm font-normal text-base-content/60">{example.season}</span>
					</h5>
				{/snippet}
			</KitDetections>
		{/each}
	</div>
</figure>
