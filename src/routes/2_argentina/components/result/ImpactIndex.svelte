<script lang="ts">
	import { IMPACT_ORDER, IMPACT_VALUES } from '$lib/constants/impact';
	import { t } from '../../text';
	import { fmt } from '$lib/utils/format';
	import { IMPACT_COLORS } from '$lib/constants/colors';
</script>

<table class="w-full max-w-xl border-collapse font-sans text-sm">
	<thead>
		<tr class="border-b-2 border-base-content text-left text-xs tracking-wide uppercase">
			<th class="py-1.5 pr-3 font-bold">{$t('results.index.col')}</th>
			<th class="py-1.5 font-bold">{$t('results.when.col')}</th>
		</tr>
	</thead>
	<tbody>
		{#each IMPACT_ORDER as impact (impact)}
			<tr class="border-b border-base-300">
				<td class="py-2 pr-3 whitespace-nowrap">
					<span
						class="mr-2 inline-block size-3 rounded-full align-middle"
						style:background-color={IMPACT_COLORS[impact]}
					></span>
					<strong class="text-lg tabular-nums">{$fmt.number(IMPACT_VALUES[impact])}</strong>
				</td>
				<td class="py-2">{$t(`results.index.${impact}`)}</td>
			</tr>
		{/each}
	</tbody>
</table>
<p class="mt-2 font-sans text-xs text-base-content/60">{$t('results.index.note')}</p>
