<script lang="ts">
	import Combobox from '$lib/components/Combobox.svelte';
	import type { SeasonKit } from '$lib/types/kits';
	import { fmt } from '$lib/utils/format';
	import { t, td } from '../../text';

	/**
	 * Buscador para destacar un rubro o una marca. `value`: '' = sin filtro, "r:<rubro>" o "b:<marca>".
	 * Al lado de cada uno, en cuantas camisetas aparece.
	 */
	let { kits, value = $bindable('') }: { kits: SeasonKit[]; value: string } = $props();

	function count(of: (brand: SeasonKit['brands'][number]) => string | null) {
		const totals: Record<string, number> = {};
		for (const kit of kits) {
			for (const key of new Set(kit.brands.map(of))) if (key) totals[key] = (totals[key] ?? 0) + 1;
		}
		return Object.entries(totals);
	}

	// de mas a menos camisetas; los empates, en orden alfabetico
	const byCount = (a: [string, number], z: [string, number]) =>
		z[1] - a[1] || a[0].localeCompare(z[0]);

	const groups = $derived([
		{
			label: $t('evolution.filter.categories'),
			options: count((b) => b.category)
				.sort(byCount)
				.map(([category, n]) => ({
					value: `r:${category}`,
					label: $td('industry', category),
					detail: $fmt.number(n)
				}))
		},
		{
			label: $t('evolution.filter.brands'),
			options: count((b) => b.name)
				.sort(byCount)
				.map(([brand, n]) => ({ value: `b:${brand}`, label: brand, detail: $fmt.number(n) }))
		}
	]);
</script>

<Combobox
	{groups}
	bind:value
	class="w-72"
	label={$t('evolution.filter.label')}
	placeholder={$t('evolution.filter.all')}
	clearLabel={$t('evolution.search.clear')}
	emptyLabel={$t('evolution.search.empty')}
/>
