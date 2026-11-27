<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import RegulationCard from './RegulationCard.svelte';

	// Solo las medidas con camisetas posteriores: Brasil, que todavia no las tiene, se cuenta en el texto.
	// El texto solo se muestra con los datos ya cargados
	const regulations = $derived(
		$dataStore.global!.regulations.flatMap(({ after, ...item }) =>
			after ? [{ ...item, after }] : []
		)
	);
</script>

<ul class="grid gap-4 font-sans md:grid-cols-3">
	{#each regulations as regulation (regulation.id)}
		<RegulationCard {...regulation} />
	{/each}
</ul>
