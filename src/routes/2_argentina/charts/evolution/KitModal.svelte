<script lang="ts">
	import KitDetections from '$lib/components/KitDetections.svelte';
	import type { KitHistory } from '$lib/types/kits';
	import { t, td } from '../../text';
	import { KIND_COLORS, kitKind } from './kinds';
	import Thumb from './Thumb.svelte';

	let {
		history,
		gallery,
		position = $bindable()
	}: {
		history: KitHistory;
		/** Indices (en `history.kits`) de las camisetas del año, en el orden en que se ven en el grafico */
		gallery: number[];
		/** Cual de la galeria se muestra; null = cerrada */
		position: number | null;
	} = $props();

	let dialog = $state<HTMLDialogElement>();
	let strip = $state<HTMLDivElement>();
	let swipeFrom: number | null = null;

	const index = $derived(position === null ? null : gallery[position]);
	const kit = $derived(index === null ? null : history.kits[index]);

	$effect(() => {
		if (!dialog) return;
		if (position !== null && !dialog.open) dialog.showModal();
		else if (position === null && dialog.open) dialog.close();
	});

	// la miniatura de la camiseta que se esta viendo queda a la vista
	$effect(() => {
		if (position === null) return;
		const current = strip?.children[position] as HTMLElement | undefined;
		if (strip && current)
			strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + current.clientWidth / 2;
	});

	function move(step: number) {
		if (position === null) return;
		position = (position + step + gallery.length) % gallery.length;
	}

	function keys(event: KeyboardEvent) {
		// las teclas no llegan a la pagina de atras
		event.stopPropagation();
		if (event.key === 'ArrowLeft') move(-1);
		if (event.key === 'ArrowRight') move(1);
	}

	function swipeEnd(event: PointerEvent) {
		if (swipeFrom !== null && Math.abs(event.clientX - swipeFrom) > 50)
			move(event.clientX < swipeFrom ? 1 : -1);
		swipeFrom = null;
	}
</script>

<dialog
	bind:this={dialog}
	class="modal"
	aria-label={kit ? `${kit.team}, ${kit.season}` : undefined}
	onclose={() => (position = null)}
	onkeydown={keys}
>
	<div class="modal-box flex w-[min(92vw,30rem)] max-w-none flex-col gap-3 p-3 font-sans">
		{#if kit && position !== null}
			<div class="flex items-center justify-between gap-2">
				<button
					type="button"
					class="btn btn-square btn-ghost btn-sm"
					aria-label={$t('evolution.prev')}
					onclick={() => move(-1)}>←</button
				>
				<p class="text-center text-sm text-base-content/70">
					<strong class="text-base-content">{kit.year}</strong>
					· {$t('evolution.position', { n: position + 1, total: gallery.length })}
				</p>
				<div class="flex gap-1">
					<button
						type="button"
						class="btn btn-square btn-ghost btn-sm"
						aria-label={$t('evolution.next')}
						onclick={() => move(1)}>→</button
					>
					<button
						type="button"
						class="btn btn-square btn-ghost btn-sm"
						aria-label={$t('evolution.close')}
						onclick={() => (position = null)}>×</button
					>
				</div>
			</div>

			<div bind:this={strip} class="relative flex shrink-0 gap-1 overflow-x-auto pb-1">
				{#each gallery as item, i (item)}
					{@const itemKind = kitKind(history.kits[item])}
					<button
						type="button"
						class="w-9 shrink-0 cursor-pointer border-b-2 {i === position
							? 'bg-base-300'
							: 'opacity-60'}"
						style:border-color={itemKind ? KIND_COLORS[itemKind] : 'transparent'}
						aria-label={history.kits[item].team}
						aria-current={i === position}
						onclick={() => (position = i)}
					>
						<Thumb {history} index={item} />
					</button>
				{/each}
			</div>

			<div
				role="presentation"
				class="touch-pan-y"
				onpointerdown={(event) => (swipeFrom = event.clientX)}
				onpointerup={swipeEnd}
			>
				{#key kit.image}
					<KitDetections
						image={kit.image}
						alt={$t('kit.alt', { name: kit.team })}
						empty={$t('evolution.noBrands')}
						maxHeight="46dvh"
						url={kit.url}
						archive={kit.archive}
						brands={kit.brands.map((brand) => ({
							name: brand.name,
							region: $td('region', brand.region),
							note: brand.type === 'fabricante' ? $t('evolution.maker') : undefined,
							tag: brand.category ? $td('industry', brand.category) : undefined,
							highlight: brand.bet
								? { color: KIND_COLORS[brand.bet], label: $t(`evolution.badge.${brand.bet}`) }
								: null,
							box: brand.box
						}))}
					>
						{#snippet heading()}
							<h5 class="text-lg font-bold">
								{kit.team}
								<span class="text-sm font-normal text-base-content/60">{kit.season}</span>
							</h5>
						{/snippet}
					</KitDetections>
				{/key}
			</div>
		{/if}
	</div>
	<form method="dialog" class="modal-backdrop">
		<button aria-label={$t('evolution.close')}></button>
	</form>
</dialog>
