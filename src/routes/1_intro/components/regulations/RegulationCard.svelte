<script lang="ts">
	import { onMount } from 'svelte';
	import Rich from '$lib/components/Rich.svelte';
	import { inline } from '$lib/i18n/rich';
	import type { GlobalStats } from '$lib/types/global';
	import { useText } from '../../text';
	import Shirt from './Shirt.svelte';

	type Regulation = GlobalStats['regulations'][number];

	/**
	 * Un plantel de camisetas, una por club: arrancan como antes de la medida y, al llegar a la pantalla, se
	 * despintan de a una mientras baja el contador.
	 */
	let { id, before, after }: Regulation & { after: NonNullable<Regulation['after']> } = $props();

	const text = useText();

	/** Espera antes de empezar, para llegar a ver el "antes", y ritmo de despintado */
	const WAIT_MS = 1200;
	const EVERY_MS = 280;

	/** Cuantas camisetas dejan de tener apuestas */
	const lost = $derived(before.bet - after.bet);

	let card = $state<HTMLElement>();
	let removed = $state(0);
	let showingAfter = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	/** Las que quedan solo en la manga pierden el color del cuerpo al terminar las demas */
	const sleevesOnly = $derived(showingAfter && removed === lost && after.sleeveOnly > 0);

	/** Las primeras `bet` camisetas son las que llevaban apuestas; se despintan de la ultima hacia atras */
	const shirts = $derived(
		Array.from({ length: before.kits }, (_, i) => {
			const betting = i < before.bet - removed;
			const sleeveOnly = sleevesOnly && i < after.sleeveOnly;
			return { body: betting && !sleeveOnly, sleeve: betting };
		})
	);

	function step() {
		if (removed >= lost) return;
		removed += 1;
		timer = setTimeout(step, EVERY_MS);
	}

	function show(next: boolean, wait = 0) {
		clearTimeout(timer);
		removed = 0;
		showingAfter = false;
		if (!next) return;
		// la temporada cambia recien cuando empiezan a despintarse
		const start = () => {
			showingAfter = true;
			if (matchMedia('(prefers-reduced-motion: reduce)').matches) removed = lost;
			else step();
		};
		if (wait) timer = setTimeout(start, wait);
		else start();
	}

	onMount(() => {
		const seen = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				seen.disconnect();
				show(true, WAIT_MS);
			},
			{ threshold: 0.7 }
		);
		seen.observe(card!);
		return () => {
			seen.disconnect();
			clearTimeout(timer);
		};
	});
</script>

<li bind:this={card} class="flex flex-col gap-3 border-t-4 border-primary bg-base-200 p-4">
	<p class="min-h-12 font-semibold"><Rich html={inline(text(`regulations.${id}`))} /></p>

	<div class="mx-auto grid w-full max-w-60 grid-cols-5 gap-1.5">
		{#each shirts as shirt, i (i)}
			<Shirt {...shirt} />
		{/each}
	</div>

	<p class="sr-only">
		{before.season}: {text('common.count', before)}. {after.season}: {text('common.count', after)}.
	</p>
	<p class="text-center" aria-hidden="true">
		<span
			class="text-3xl font-extrabold whitespace-nowrap tabular-nums md:text-4xl {showingAfter
				? 'text-primary'
				: ''}"
		>
			{text('common.count', { bet: before.bet - removed, kits: before.kits })}
		</span>
		<span class="block text-xs text-base-content/60">{text('regulations.with')}</span>
	</p>

	<div class="join self-center">
		{#each [false, true] as next (next)}
			<button
				type="button"
				class="btn join-item tabular-nums btn-xs {showingAfter === next
					? 'btn-primary'
					: 'btn-outline'}"
				aria-pressed={showingAfter === next}
				onclick={() => show(next)}
			>
				{next ? after.season : before.season}
			</button>
		{/each}
	</div>

	{#if after.bet > 0 && after.sleeveOnly === after.bet}
		<p class="text-center text-sm text-base-content/70">
			{text('regulations.sleeve', { n: after.bet })}
		</p>
	{/if}
</li>
