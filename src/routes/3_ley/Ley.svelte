<script lang="ts">
	import LinkPreview from '$lib/components/LinkPreview.svelte';
	import { locale } from '$lib/i18n';
	import { dataStore } from '$lib/stores/dataStore';
	import En from './content/en.md';
	import Es from './content/es.md';
	import { PREVIEWS } from './previews';

	// Todo el texto de esta seccion se escribe en content/es.md y content/en.md
	const Content = $derived($locale === 'en' ? En : Es);

	// los numeros que retoman lo visto en la seccion anterior
	const values = $derived({
		teams: $dataStore.teams?.length ?? 0,
		betTeams: $dataStore.teams?.filter((team) => team.betBrands.length > 0).length ?? 0
	});
</script>

<LinkPreview previews={PREVIEWS} />

{#if $dataStore.teams}
	<div class="story column flex flex-col gap-5 py-20">
		<Content v={values} />
	</div>
{/if}
