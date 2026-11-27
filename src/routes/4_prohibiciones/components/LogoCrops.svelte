<script lang="ts">
	import { base } from '$app/paths';
	import { dataStore } from '$lib/stores/dataStore';
	import type { CountryId } from '../countries';

	/** El logo recortado de las camisetas donde la casa de apuestas sigue: como medio, como app o en la manga */
	let { country }: { country: CountryId } = $props();

	const crops = $derived($dataStore.global!.bans.crops.filter((crop) => crop.country === country));
</script>

<ul class="grid grid-cols-2 gap-2 font-sans">
	{#each crops as crop (crop.team)}
		<li class="flex flex-col items-center gap-1">
			<img
				src="{base}/{crop.image}"
				alt="{crop.team}: {crop.brand}"
				class="h-24 w-full bg-base-200 object-contain"
			/>
			<span class="text-center text-xs leading-tight text-base-content/60">
				{crop.team} · {crop.season}
			</span>
		</li>
	{/each}
</ul>
