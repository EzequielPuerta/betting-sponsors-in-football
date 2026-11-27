<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import { t } from '../text';

	/** Las casas de apuestas que siguen en las camisetas del ultimo año, por division */
	let { country }: { country: string } = $props();

	const divisions = $derived(
		[1, 2].map((division) => {
			const rows = $dataStore.global!.bans.survivors.filter(
				(r) => r.country === country && r.division === division
			);
			// con pocas se dice el club; con muchas, cuantos clubes lleva cada marca
			const few = rows.length <= 3;
			const counts: Record<string, number> = {};
			for (const row of rows) counts[row.brand] = (counts[row.brand] ?? 0) + 1;
			const names = few
				? rows.map((r) => `${r.brand} (${r.team}${r.sleeve ? `, ${$t('survivors.sleeve')}` : ''})`)
				: Object.entries(counts)
						.sort((a, z) => z[1] - a[1] || a[0].localeCompare(z[0]))
						.map(([brand, n]) => (n > 1 ? `${brand} ×${n}` : brand));
			return { division, names };
		})
	);
</script>

<div class="font-sans text-sm leading-snug">
	<p class="font-bold">{$t('survivors.title')}</p>
	{#each divisions as { division, names } (division)}
		<p class="mt-0.5">
			<span class="text-base-content/60">{$t(`chart.division${division}`)}:</span>
			{names.length ? names.join(', ') : $t('survivors.none')}
		</p>
	{/each}
</div>
