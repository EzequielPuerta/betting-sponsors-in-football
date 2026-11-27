<script lang="ts">
	import { get } from 'svelte/store';
	import LinkPreview from '$lib/components/LinkPreview.svelte';
	import { locale } from '$lib/i18n';
	import { dataStore } from '$lib/stores/dataStore';
	import En, { metadata as en } from './content/en.md';
	import Es, { metadata as es } from './content/es.md';
	import { PREVIEWS } from './previews';
	import { setLabels } from './text';
	import { banValues } from './values';

	// Todo el texto de esta seccion se escribe en content/es.md y content/en.md
	const Content = $derived($locale === 'en' ? En : Es);

	// los rotulos tienen que estar antes de que se arme el primer componente, y cambian con el idioma
	setLabels(get(locale) === 'en' ? en : es);
	$effect.pre(() => setLabels($locale === 'en' ? en : es));

	const values = $derived($dataStore.global ? banValues($dataStore.global.bans) : undefined);
</script>

<LinkPreview previews={PREVIEWS} />

{#if values}
	<Content v={values} />
{/if}
