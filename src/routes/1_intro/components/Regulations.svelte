<script lang="ts">
	import { dataStore } from '$lib/stores/dataStore';
	import Rich from '$lib/components/Rich.svelte';
	import { inline } from '$lib/i18n/rich';
	import { useText } from '../text';

	const text = useText();

	// el texto solo se muestra con los datos ya cargados
	const regulations = $derived($dataStore.global!.regulations);
</script>

<ul class="grid gap-4 font-sans md:grid-cols-2">
	{#each regulations as { id, before, after } (id)}
		<li class="flex flex-col gap-2 border-t-4 border-primary bg-base-200 p-4">
			<p class="min-h-12 font-semibold"><Rich html={inline(text(`regulations.${id}`))} /></p>

			<!-- antes → despues: cantidades arriba y temporadas abajo, alineadas en las mismas columnas -->
			<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 text-center">
				<span class="text-3xl font-extrabold whitespace-nowrap tabular-nums md:text-4xl">
					{text('common.count', before)}
				</span>
				<span class="text-xl text-base-content/50">→</span>
				<span
					class="text-3xl font-extrabold whitespace-nowrap text-primary tabular-nums md:text-4xl"
				>
					{after ? text('common.count', after) : '?'}
				</span>

				<div class="col-span-3 divider my-1 text-xs text-base-content/60">
					{text('regulations.shirtsIn')}
				</div>

				<span class="text-sm whitespace-nowrap tabular-nums">{before.season}</span>
				<span class="text-base-content/50">→</span>
				<span class="text-sm whitespace-nowrap tabular-nums">
					{after ? after.season : text('regulations.next')}
				</span>
			</div>

			{#if !after}
				<p class="text-sm text-base-content/70">{text('regulations.pending')}</p>
			{:else if after.bet > 0 && after.sleeveOnly === after.bet}
				<p class="text-sm text-base-content/70">
					{text('regulations.sleeve', { n: after.bet })}
				</p>
			{/if}
		</li>
	{/each}
</ul>
