<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { base } from '$app/paths';
	import { t } from '$lib/i18n';
	import { prefetchList } from '$lib/registry/prefetch';
	import { HERO_POSTER, HERO_VIDEO, prefetch } from '$lib/stores/preload';
	import {
		dataStore,
		isDataLoaded,
		loadAll,
		loadFailed,
		loadingProgress
	} from '$lib/stores/dataStore';
	import ErrorScreen from '$lib/components/ErrorScreen.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import ScrollProgress from '$lib/components/ScrollProgress.svelte';
	import SectionDivider from '$lib/components/SectionDivider.svelte';
	import Intro from './1_intro/Intro.svelte';
	import Argentina from './2_argentina/Argentina.svelte';
	import Ley from './3_ley/Ley.svelte';
	import Bans from './4_prohibiciones/Bans.svelte';

	const load = () => loadAll([`${base}/crests/boca-juniors.png`, `${base}/${HERO_POSTER}`]);

	onMount(() => {
		load();
	});

	// con la pagina ya a la vista, se adelanta lo que viene
	$effect(() => {
		if ($isDataLoaded) prefetch(prefetchList($dataStore));
	});

	const totals = $derived($dataStore.global?.totals);

	const markers = $derived([
		{ id: '#seccion-intro', label: $t('section.intro.title') },
		{ id: '#seccion-argentina', label: $t('section.argentina.title') },
		{ id: '#seccion-ley', label: $t('section.law.title') },
		{ id: '#seccion-prohibiciones', label: $t('section.bans.title') }
	]);
</script>

{#if $loadFailed}
	<ErrorScreen title={$t('error.data.title')} body={$t('error.data.body')}>
		{#snippet actions()}
			<button type="button" class="btn btn-primary" onclick={load}>{$t('error.retry')}</button>
		{/snippet}
	</ErrorScreen>
{:else if !$isDataLoaded}
	<div
		class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-base-100"
		out:fade={{ duration: 300 }}
	>
		<span class="kicker">{$t('loading')}</span>
		<progress class="progress h-1 w-48 progress-primary" value={$loadingProgress} max="100"
		></progress>
	</div>
{:else}
	<Hero
		kicker={$t('hero.kicker')}
		title={$t('hero.title')}
		deck={$t('hero.deck')}
		byline={totals && $t('hero.byline', totals)}
		video={HERO_VIDEO}
		poster={HERO_POSTER}
	/>

	<ScrollProgress {markers}>
		<SectionDivider
			id="seccion-intro"
			n={1}
			title={$t('section.intro.title')}
			deck={$t('section.intro.deck')}
		/>
		<Intro />

		<SectionDivider
			id="seccion-argentina"
			n={2}
			title={$t('section.argentina.title')}
			deck={$t('section.argentina.deck')}
		/>
		<Argentina />

		<SectionDivider
			id="seccion-ley"
			n={3}
			title={$t('section.law.title')}
			deck={$t('section.law.deck')}
		/>
		<Ley />

		<SectionDivider
			id="seccion-prohibiciones"
			n={4}
			title={$t('section.bans.title')}
			deck={$t('section.bans.deck')}
		/>
		<Bans />
	</ScrollProgress>
{/if}
