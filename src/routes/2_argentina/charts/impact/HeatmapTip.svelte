<script lang="ts" module>
	export type HeatmapCell = {
		club: string;
		industry: string;
		kind: 'bet' | 'finance' | 'other' | 'empty';
		sponsors: string;
	};
</script>

<script lang="ts">
	import { t } from '../../text';
	import ChartTooltip from '$lib/components/charts/ChartTooltip.svelte';

	let { cell }: { cell: HeatmapCell } = $props();
</script>

<!-- las celdas sin marca no tienen nada para contar: solo se resalta su fila -->
{#if cell.kind !== 'empty'}
	<ChartTooltip
		title={cell.club}
		entries={[
			{ label: $t('heatmap.sponsor'), value: cell.sponsors },
			{ label: $t('heatmap.industry'), value: cell.industry }
		]}
		footer={cell.kind === 'bet' ? $t('heatmap.bet') : undefined}
	/>
{/if}
