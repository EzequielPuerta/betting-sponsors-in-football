<script lang="ts" module>
	export type DetectedBrand = {
		name: string;
		/** Zona de la camiseta, ya traducida */
		region: string;
		/** Aclaracion junto a la zona (ej. "fabricante") */
		note?: string;
		/** Rubro, en gris (las destacadas muestran su propia etiqueta) */
		tag?: string;
		/** Si es de interes: se destaca con ese color y esa etiqueta */
		highlight?: { color: string; label: string } | null;
		/** [x0, y0, x1, y1] como fraccion de la imagen */
		box: [number, number, number, number];
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { base } from '$app/paths';
	import KitLink from './KitLink.svelte';

	/** Foto de una camiseta con las marcas detectadas recuadradas, y debajo la lista */
	let {
		image,
		alt,
		brands,
		heading,
		empty,
		maxHeight,
		url,
		archive
	}: {
		/** Ruta relativa a la carpeta estatica */
		image: string;
		alt: string;
		brands: DetectedBrand[];
		heading: Snippet;
		/** Que decir si no se detecto ninguna marca */
		empty?: string;
		/** Alto maximo de la foto (CSS). Sin esto ocupa un cuadrado del ancho disponible */
		maxHeight?: string;
		/** Pagina de la camiseta en Football Kit Archive */
		url?: string | null;
		archive?: boolean;
	} = $props();

	let active = $state<number | null>(null);

	// primero lo destacado
	const sorted = $derived(
		[...brands].sort((a, z) => Number(Boolean(z.highlight)) - Number(Boolean(a.highlight)))
	);
	const percent = (value: number) => `${value * 100}%`;
</script>

<article class="flex flex-col border border-base-300 bg-base-200 font-sans">
	<div
		class="relative flex items-center justify-center bg-white"
		class:aspect-square={!maxHeight}
		class:[container-type:size]={!maxHeight}
	>
		<!-- las cajas van en porcentajes de la imagen, asi acompañan cualquier tamaño -->
		<div class="relative">
			<!-- sin `maxHeight`, el tope es el alto del cuadrado (100cqh) -->
			<img
				loading="lazy"
				src="{base}/{image}"
				{alt}
				class="block h-auto w-auto max-w-full"
				style:max-height={maxHeight ?? '100cqh'}
			/>
			{#each sorted as brand, i (i)}
				<div
					class="absolute border-2 transition-all {brand.highlight
						? 'z-10'
						: 'border-neutral-500/70'}"
					class:scale-125={active === i}
					class:shadow-lg={active === i}
					style:border-color={brand.highlight?.color}
					style:background-color={brand.highlight
						? `color-mix(in srgb, ${brand.highlight.color} 20%, transparent)`
						: undefined}
					style:left={percent(brand.box[0])}
					style:top={percent(brand.box[1])}
					style:width={percent(brand.box[2] - brand.box[0])}
					style:height={percent(brand.box[3] - brand.box[1])}
					role="presentation"
					onpointerenter={() => (active = i)}
					onpointerleave={() => (active = null)}
				>
					<span
						class="absolute -top-2.5 -left-2.5 flex size-5 items-center justify-center rounded-full bg-neutral-600 text-[11px] font-bold text-white"
						style:background-color={brand.highlight?.color}
						style:color={brand.highlight ? 'var(--color-primary-content)' : undefined}
					>
						{i + 1}
					</span>
				</div>
			{/each}
		</div>
		<KitLink {url} {archive} />
	</div>

	<div class="flex flex-col gap-2 p-3">
		{@render heading()}
		<ol class="flex flex-col gap-1 text-sm">
			{#each sorted as brand, i (i)}
				<li
					class="flex flex-wrap items-center gap-2 border border-base-300 px-2 py-1"
					class:bg-base-300={active === i}
					style:border-color={brand.highlight?.color}
					onpointerenter={() => (active = i)}
					onpointerleave={() => (active = null)}
				>
					<span
						class="flex size-5 shrink-0 items-center justify-center rounded-full bg-base-300 text-[11px] font-bold"
						style:background-color={brand.highlight?.color}
						style:color={brand.highlight ? 'var(--color-primary-content)' : undefined}
					>
						{i + 1}
					</span>
					<span class="font-bold" style:color={brand.highlight?.color}>{brand.name}</span>
					<span class="text-xs text-base-content/60">
						{brand.region}{brand.note ? ` · ${brand.note}` : ''}
					</span>
					{#if brand.highlight}
						<span
							class="ml-auto badge badge-sm font-bold text-primary-content"
							style:background-color={brand.highlight.color}
							style:border-color={brand.highlight.color}
						>
							{brand.highlight.label}
						</span>
					{:else if brand.tag}
						<span class="ml-auto badge badge-ghost badge-sm">{brand.tag}</span>
					{/if}
				</li>
			{:else}
				{#if empty}<li class="text-base-content/60">{empty}</li>{/if}
			{/each}
		</ol>
	</div>
</article>
