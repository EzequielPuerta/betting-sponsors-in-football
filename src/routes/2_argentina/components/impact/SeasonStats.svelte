<script lang="ts">
	import { IMPACT_COLORS } from '$lib/constants/colors';
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import { countWithImpact, meanImpact } from '$lib/utils/impact';
	import { t } from '../../text';

	const matches = $derived($dataStore.matches ?? []);

	const stats = $derived([
		{ label: 'total', value: String(matches.length), color: undefined },
		{
			label: 'atLeastOne',
			value: String(countWithImpact(matches, 0.5)),
			color: IMPACT_COLORS.one
		},
		{ label: 'both', value: String(countWithImpact(matches, 1)), color: IMPACT_COLORS.both },
		{ label: 'average', value: $fmt.number(meanImpact(matches)), color: undefined }
	]);
</script>

<ul class="flex flex-col gap-3 font-sans">
	{#each stats as stat (stat.label)}
		<li class="border-t border-base-300 pt-2">
			<span class="block text-4xl font-extrabold tabular-nums" style:color={stat.color}>
				{stat.value}
			</span>
			<span class="text-base">{$t(`impact.stat.${stat.label}`)}</span>
		</li>
	{/each}
</ul>
