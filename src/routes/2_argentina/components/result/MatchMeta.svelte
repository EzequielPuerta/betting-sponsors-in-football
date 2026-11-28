<script lang="ts">
	import { t } from '../../text';
	import { fmt } from '$lib/utils/format';
	import type { Match } from '$lib/types/match';

	let { match }: { match: Match } = $props();
</script>

<div class="flex items-baseline justify-between gap-2">
	<span class="text-[11px] font-bold tracking-wide text-primary uppercase">
		{$t('match.meta', { round: match.round, date: $fmt.matchDate(match) })}
	</span>
	<span
		class="shrink-0 border px-1.5 py-0.5 text-xs font-bold tabular-nums"
		class:border-primary={match.betImpact > 0}
		class:text-primary={match.betImpact > 0}
		class:border-base-300={match.betImpact === 0}
	>
		{$t(`match.presence.${match.betImpact === 1 ? 'both' : match.betImpact > 0 ? 'one' : 'none'}`)}
	</span>
</div>
