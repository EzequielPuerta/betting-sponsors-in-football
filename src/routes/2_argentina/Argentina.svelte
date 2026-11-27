<script lang="ts">
	import { get } from 'svelte/store';
	import { locale } from '$lib/i18n';
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import En, { metadata as en } from './content/en.md';
	import Es, { metadata as es } from './content/es.md';
	import { setLabels, t, td } from './text';
	import { argentinaValues } from './values';

	// Todo el texto de esta seccion se escribe en content/es.md y content/en.md
	const Content = $derived($locale === 'en' ? En : Es);

	// los rotulos tienen que estar antes de que se arme el primer componente, y cambian con el idioma
	setLabels(get(locale) === 'en' ? en : es);
	$effect.pre(() => setLabels($locale === 'en' ? en : es));

	const values = $derived(argentinaValues($dataStore, $fmt, $t, $td));
</script>

{#if $dataStore.matches}
	<Content v={values} />
{/if}
