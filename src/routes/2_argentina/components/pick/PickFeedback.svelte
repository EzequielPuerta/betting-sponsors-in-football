<script lang="ts">
	import { MAX_PICKS } from '$lib/constants/picks';
	import { pickedMatches } from '$lib/stores/picks';
	import { t } from '../../text';

	const picked = $derived($pickedMatches);
	const missing = $derived(MAX_PICKS - picked.length);

	// Lo que se le devuelve al lector mientras elige: nada que revele el indice, solo lo que ya ve en el grafico.
	const feedback = $derived.by(() => {
		if (picked.length === 0) return $t('pick.feedback.none');
		if (missing > 0) {
			const last = picked[picked.length - 1];
			return $t(missing === 1 ? 'pick.feedback.partialOne' : 'pick.feedback.partialMany', {
				home: last.home.name,
				homeGoals: last.home.goals,
				awayGoals: last.away.goals,
				away: last.away.name,
				missing
			});
		}
		const goals = picked.reduce((sum, m) => sum + m.goals, 0);
		const rounds = new Set(picked.map((m) => m.round)).size;
		return $t(rounds === 1 ? 'pick.feedback.doneOne' : 'pick.feedback.doneMany', { goals, rounds });
	});
</script>

<p class="font-sans text-base font-semibold text-primary">{feedback}</p>
