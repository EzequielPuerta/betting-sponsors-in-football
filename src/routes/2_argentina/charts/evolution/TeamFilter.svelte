<script lang="ts">
	import Combobox from '$lib/components/Combobox.svelte';
	import type { SeasonKit } from '$lib/types/kits';
	import { fmt } from '$lib/utils/format';
	import { t } from '../../text';

	/** Buscador para ver un solo club, año por año. `value`: nombre del club, '' = todos */
	let { kits, value = $bindable('') }: { kits: SeasonKit[]; value: string } = $props();

	// sin las siglas del principio, para que cada club quede donde uno lo busca
	const short = (team: string) => team.replace(/^(CA|Club) /, '');

	const groups = $derived.by(() => {
		const totals: Record<string, number> = {};
		for (const kit of kits) totals[kit.team] = (totals[kit.team] ?? 0) + 1;
		return [
			{
				options: Object.entries(totals)
					.sort((a, z) => short(a[0]).localeCompare(short(z[0])))
					.map(([team, n]) => ({
						value: team,
						label: short(team),
						search: team,
						detail: $fmt.number(n)
					}))
			}
		];
	});
</script>

<Combobox
	{groups}
	bind:value
	label={$t('evolution.team.label')}
	placeholder={$t('evolution.team.all')}
	clearLabel={$t('evolution.search.clear')}
	emptyLabel={$t('evolution.search.empty')}
/>
