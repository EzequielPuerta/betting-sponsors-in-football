<script lang="ts">
	import { IMPACT_COLORS } from '$lib/constants/colors';
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import { countWithImpact } from '$lib/utils/impact';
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
		{
			label: 'probability',
			value: $fmt.percent(countWithImpact(matches, 0.5) / matches.length),
			color: undefined
		}
	]);
</script>

<!-- en el celular, de a dos y mas chicas: la tarjeta no tiene que tapar el grafico -->
<ul class="grid grid-cols-2 gap-x-3 gap-y-2 font-sans md:flex md:flex-col md:gap-3">
	{#each stats as stat (stat.label)}
		<li class="border-t border-base-300 pt-1 md:pt-2">
			<span class="block text-2xl font-extrabold tabular-nums md:text-4xl" style:color={stat.color}>
				{stat.value}
			</span>
			<span class="block text-xs leading-tight md:text-base">{$t(`impact.stat.${stat.label}`)}</span
			>
		</li>
	{/each}
</ul>
