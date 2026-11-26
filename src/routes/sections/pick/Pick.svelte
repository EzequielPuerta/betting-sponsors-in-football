<script lang="ts">
	import Rich from '$lib/components/Rich.svelte';
	import { t } from '$lib/i18n';
	import PickList from './components/PickList.svelte';
	import ScrollyStep from '$lib/components/scrolly/ScrollyStep.svelte';
	import AdaptiveScrolly from '$lib/components/scrolly/AdaptiveScrolly.svelte';
	import { MAX_PICKS } from '$lib/constants/picks';
	import { dataStore } from '$lib/stores/dataStore';
	import { pickedMatches } from '$lib/stores/picks';
	import { rounds } from '$lib/utils/matches';
	import { configurations, type PickState } from './chartConfigurations';
	import Main from './components/Main.svelte';

	let chartState = $state<PickState>('overview');
	const sectionProps = $derived(configurations[chartState]);

	const show = (state: PickState) => () => {
		chartState = state;
	};

	const matches = $derived($dataStore.matches ?? []);
	const picked = $derived($pickedMatches);
	const missing = $derived(MAX_PICKS - picked.length);

	// Lo que se le devuelve al lector mientras elige: nada que revele el indice, solo lo que ya ve en el grafico.
	const pickedGoals = $derived(picked.reduce((sum, m) => sum + m.goals, 0));
	const pickedRounds = $derived(new Set(picked.map((m) => m.round)).size);
	const feedback = $derived.by(() => {
		if (picked.length === 0) return $t('pick.feedback.none');
		if (missing > 0) {
			const last = picked[picked.length - 1];
			return $t('pick.feedback.partial', {
				home: last.home.name,
				homeGoals: last.home.goals,
				awayGoals: last.away.goals,
				away: last.away.name,
				missing
			});
		}
		return $t('pick.feedback.done', { goals: pickedGoals, rounds: pickedRounds });
	});
</script>

{#snippet telling()}
	<ScrollyStep showData="force-refresh" symmetric="onEnter" onEnter={show('overview')}>
		<p>
			<Rich html={$t('pick.step1', { matches: matches.length, rounds: rounds(matches).length })} />
		</p>
	</ScrollyStep>

	<ScrollyStep showData symmetric="onEnter" onEnter={show('overview')}>
		<p><Rich html={$t('pick.step2')} /></p>
	</ScrollyStep>

	<ScrollyStep showData symmetric="onEnter" onEnter={show('overview')}>
		<p><Rich html={$t('pick.step3')} /></p>
	</ScrollyStep>

	<ScrollyStep showData symmetric="onEnter" onEnter={show('pick')} dvhHeightFactor={3}>
		<p class="mb-3"><Rich html={$t('pick.step4', { max: MAX_PICKS })} /></p>
		<p class="mb-3 font-sans text-base font-semibold text-primary">{feedback}</p>
		<PickList />
	</ScrollyStep>
{/snippet}

<AdaptiveScrolly {telling} content={Main} props={sectionProps} />
