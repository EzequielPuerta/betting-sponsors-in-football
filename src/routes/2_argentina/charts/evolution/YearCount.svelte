<script lang="ts">
	import { KIND_COLORS } from './kinds';

	/** Cuantas camisetas de un año llevan casa de apuestas, sobre el total */
	let {
		online,
		traditional,
		total,
		selected
	}: {
		online: number;
		traditional: number;
		total: number;
		/** Con un filtro puesto, se cuenta eso en lugar de las apuestas */
		selected?: { n: number; color: string } | null;
	} = $props();
</script>

{#if selected}
	<span class:opacity-50={!selected.n} style:color={selected.n ? selected.color : undefined}>
		{selected.n}/{total}
	</span>
{:else}
	{#if traditional}
		<span style:color={KIND_COLORS.traditional}>{traditional}/{total}</span>
	{/if}
	<!-- en los años que solo tienen tradicionales alcanza con su rotulo -->
	{#if online || !traditional}
		<span class:opacity-50={!online} style:color={online ? KIND_COLORS.online : undefined}>
			{online}/{total}
		</span>
	{/if}
{/if}
