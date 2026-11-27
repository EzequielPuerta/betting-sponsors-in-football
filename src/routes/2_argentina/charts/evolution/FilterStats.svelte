<script lang="ts">
	import type { SeasonKit } from '$lib/types/kits';
	import { fmt } from '$lib/utils/format';
	import { t, td } from '../../text';
	import { matching } from './kinds';

	/**
	 * Que parte de las camisetas lleva lo elegido. Un rubro, sobre el total; una marca, ademas sobre las que
	 * llevan algo de su mismo rubro. Con un club elegido, todo se calcula sobre sus camisetas.
	 */
	let {
		kits,
		filter,
		team,
		color
	}: {
		kits: SeasonKit[];
		/** "r:<rubro>" o "b:<marca>" */
		filter: string;
		/** '' = todos */
		team: string;
		color: string;
	} = $props();

	const stats = $derived.by(() => {
		const pool = team ? kits.filter((kit) => kit.team === team) : kits;
		const n = pool.filter((kit) => matching(kit, filter).length).length;
		const found = [];

		if (filter.startsWith('b:')) {
			const category = kits
				.flatMap((kit) => matching(kit, filter))
				.find((b) => b.category)?.category;
			if (category) {
				const total = pool.filter((kit) => kit.brands.some((b) => b.category === category)).length;
				found.push({
					n,
					total,
					caption: $t('evolution.stats.ofCategory', { category: $td('industry', category) })
				});
			}
		}
		found.push({
			n,
			total: pool.length,
			caption: team ? $t('evolution.stats.ofTeam', { team }) : $t('evolution.stats.ofAll')
		});
		return found;
	});
</script>

<dl class="flex gap-6" aria-live="polite">
	{#each stats as stat (stat.caption)}
		<div class="flex w-44 flex-col-reverse justify-end">
			<dt class="text-xs leading-tight text-base-content/60">
				{stat.caption}
				<span class="block tabular-nums">
					{$t('evolution.stats.count', {
						n: $fmt.number(stat.n),
						total: $fmt.number(stat.total)
					})}
				</span>
			</dt>
			<dd class="text-3xl leading-tight font-bold tabular-nums" style:color>
				{$fmt.percent(stat.total ? stat.n / stat.total : 0, 1)}
			</dd>
		</div>
	{/each}
</dl>
