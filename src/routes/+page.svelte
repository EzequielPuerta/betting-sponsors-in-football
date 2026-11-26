<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { base } from '$app/paths';
	import { t } from '$lib/i18n';
	import { dataStore, isDataLoaded, loadAll, loadingProgress } from '$lib/stores/dataStore';
	import Hero from '$lib/components/Hero.svelte';
	import TextBlock from '$lib/components/TextBlock.svelte';
	import ScrollGate from './ScrollGate.svelte';
	import Intro from './sections/intro/Intro.svelte';
	import Pick from './sections/pick/Pick.svelte';
	import Results from './sections/result/Results.svelte';
	import Impact from './sections/impact/Impact.svelte';

	onMount(() => {
		loadAll([`${base}/crests/boca-juniors.png`]);
	});

	const total = $derived($dataStore.matches?.length ?? 0);
</script>

{#if !$isDataLoaded}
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
		byline={$t('hero.byline')}
		video="video/hero-collage.mp4"
	/>

	<Intro />

	<TextBlock>
		<p>{$t('page.p1')}</p>
		<p>{$t('page.p2', { total })}</p>
	</TextBlock>

	<div id="pick">
		<Pick />
	</div>
	<ScrollGate targetId="pick" />
	<Results />
	<Impact />
{/if}
