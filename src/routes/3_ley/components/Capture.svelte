<script lang="ts">
	import { base } from '$app/paths';

	/** Captura de pantalla a todo el ancho de la columna, para que se lea; tocandola se abre la original */
	let {
		src,
		href,
		alt,
		caption
	}: {
		/** Ruta relativa a la carpeta estatica */
		src: string;
		/** URL de donde salio */
		href: string;
		alt: string;
		caption: string;
	} = $props();
</script>

<figure class="font-sans">
	<!-- es una pagina externa, no una ruta: `resolve` no aplica -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a {href} target="_blank" rel="noopener" class="block border border-base-300">
		<img src="{base}/{src}" {alt} loading="lazy" class="block w-full" />
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
	<figcaption class="mt-2 text-sm text-base-content/60">{caption}</figcaption>
</figure>
