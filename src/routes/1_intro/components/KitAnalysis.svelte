<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import { base } from '$app/paths';
	import { t } from '$lib/i18n';
	import { useData, useText } from '../text';
	import type { KitExample } from '$lib/types/global';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const examples = $derived($dataStore.global!.examples);

	/** Marca resaltada al pasar por la lista o por su caja: "equipo|indice" */
	let active = $state<string | null>(null);

	// primero las casas de apuestas, que son lo que se destaca
	const sorted = (example: KitExample) =>
		[...example.brands].sort((a, z) => Number(z.isBet) - Number(a.isBet));

	const percent = (value: number) => `${value * 100}%`;
</script>

<figure class="font-sans">
	<figcaption class="mb-4">
		<h4 class="text-xl font-bold">{text('analysis.title')}</h4>
		<p class="text-sm text-base-content/60">{text('analysis.text')}</p>
	</figcaption>

	<div class="grid gap-4 sm:grid-cols-2">
		{#each examples as example (example.team)}
			<article class="flex flex-col border border-base-300 bg-base-200">
				<div class="flex aspect-square items-center justify-center bg-white">
					<!-- las cajas van en porcentajes de la imagen, asi acompañan cualquier tamaño -->
					<div class="relative max-h-full">
						<img
							src="{base}/{example.image}"
							alt={$t('kit.alt', { name: example.team })}
							class="block max-h-full w-full"
							loading="lazy"
						/>
						{#each sorted(example) as brand, i (i)}
							{@const key = `${example.team}|${i}`}
							<div
								class="absolute border-2 transition-all {brand.isBet
									? 'z-10 border-primary bg-primary/20 ring-2 ring-primary/50'
									: 'border-neutral-500/70'}"
								class:scale-125={active === key}
								class:shadow-lg={active === key}
								style:left={percent(brand.box[0])}
								style:top={percent(brand.box[1])}
								style:width={percent(brand.box[2] - brand.box[0])}
								style:height={percent(brand.box[3] - brand.box[1])}
								role="presentation"
								onpointerenter={() => (active = key)}
								onpointerleave={() => (active = null)}
							>
								<span
									class="absolute -top-2.5 -left-2.5 flex size-5 items-center justify-center rounded-full text-[11px] font-bold {brand.isBet
										? 'bg-primary text-primary-content'
										: 'bg-neutral-600 text-white'}"
								>
									{i + 1}
								</span>
							</div>
						{/each}
					</div>
				</div>

				<div class="flex flex-col gap-2 p-3">
					<h5 class="text-lg font-bold">
						{example.team}
						<span class="text-sm font-normal text-base-content/60">{example.season}</span>
					</h5>
					<ol class="flex flex-col gap-1 text-sm">
						{#each sorted(example) as brand, i (i)}
							{@const key = `${example.team}|${i}`}
							<li
								class="flex flex-wrap items-center gap-2 border px-2 py-1 {brand.isBet
									? 'border-primary'
									: 'border-base-300'}"
								class:bg-base-300={active === key}
								onpointerenter={() => (active = key)}
								onpointerleave={() => (active = null)}
							>
								<span
									class="flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold {brand.isBet
										? 'bg-primary text-primary-content'
										: 'bg-base-300'}"
								>
									{i + 1}
								</span>
								<span class="font-bold" class:text-primary={brand.isBet}>{brand.name}</span>
								<span class="text-xs text-base-content/60">
									{dataName('region', brand.region)}{brand.type === 'fabricante'
										? ` · ${text('analysis.maker')}`
										: ''}
								</span>
								{#if brand.isBet}
									<span class="ml-auto badge badge-sm font-bold badge-primary">
										{text('analysis.bet')}
									</span>
								{/if}
							</li>
						{/each}
					</ol>
				</div>
			</article>
		{/each}
	</div>
</figure>
