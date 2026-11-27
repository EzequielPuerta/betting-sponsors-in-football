<script lang="ts">
	import type { KitHistory } from '$lib/types/kits';
	import { t } from '../../text';
	import Thumb from './Thumb.svelte';

	/** Una camiseta del grafico: en color si esta destacada, gris si no */
	let {
		history,
		index,
		color,
		onopen,
		onshow,
		onhide
	}: {
		history: KitHistory;
		index: number;
		/** Con que color se destaca; null = en gris */
		color: string | null;
		onopen: () => void;
		onshow: (target: HTMLElement) => void;
		onhide: () => void;
	} = $props();

	const kit = $derived(history.kits[index]);
</script>

<button
	type="button"
	class="block w-full cursor-pointer border-b-2 border-transparent p-px transition-transform hover:z-10 hover:scale-150 focus-visible:z-10 focus-visible:scale-150 {color
		? ''
		: 'opacity-35 grayscale hover:opacity-100'}"
	style:border-color={color ?? undefined}
	style:background-color={color ? `color-mix(in srgb, ${color} 25%, transparent)` : undefined}
	aria-label={$t('evolution.open', { team: kit.team, year: kit.year })}
	onclick={onopen}
	onpointerenter={(e) => e.pointerType === 'mouse' && onshow(e.currentTarget)}
	onpointerleave={onhide}
	onfocus={(e) => e.currentTarget.matches(':focus-visible') && onshow(e.currentTarget)}
	onblur={onhide}
>
	<Thumb {history} {index} />
</button>
