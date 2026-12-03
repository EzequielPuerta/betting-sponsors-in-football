<script lang="ts">
	import { base } from '$app/paths';

	type Item = {
		src: string;
		alt: string;
		caption: string;
		/** Pagina a la que lleva la foto */ href: string;
	};

	/** Dos fotos del mismo tamaño: una al lado de la otra y, en el celular, una debajo de la otra (en el orden dado) */
	let { items }: { items: [Item, Item] } = $props();
</script>

<div class="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
	{#each items as item (item.src)}
		<figure>
			<!-- las dos con la misma proporcion, asi quedan alineadas aunque la foto original sea distinta -->
			<!-- es un sitio externo, no una ruta de la app -->
			<!-- eslint-disable svelte/no-navigation-without-resolve -->
			<a href={item.href} target="_blank" rel="noopener noreferrer" class="block">
				<img
					src="{base}/{item.src}"
					alt={item.alt}
					class="aspect-4/5 w-full bg-white object-cover"
					loading="lazy"
				/>
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
			<figcaption class="mt-2 font-sans text-sm text-base-content/60">{item.caption}</figcaption>
		</figure>
	{/each}
</div>
