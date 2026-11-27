<script lang="ts">
	import { t } from '$lib/i18n';

	/** Boton flotante sobre la foto de una camiseta, hacia la pagina de donde sale */
	let {
		url,
		archive = false
	}: {
		url?: string | null;
		/** La foto salio de Football Kit Archive; si no, el boton dice "Ver en origen" */
		archive?: boolean;
	} = $props();

	const label = $derived($t(archive ? 'kit.link' : 'kit.plainLink'));
</script>

{#if url}
	<!-- el contenedor de la foto tiene que ser `relative` -->
	<div class="tooltip absolute tooltip-left right-1.5 bottom-1.5 z-20" data-tip={label}>
		<!-- es un sitio externo, no una ruta de la app -->
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<a
			href={url}
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-circle border-white/30 bg-black/70 text-white btn-xs hover:bg-black"
			aria-label={label}>↗</a
		>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	</div>
{/if}
