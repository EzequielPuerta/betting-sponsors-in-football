<script lang="ts" module>
	export type LinkPreviewData = {
		site: string;
		title: string;
		description?: string;
	};
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';

	/**
	 * Tarjeta con la vista previa de un link. Se monta una sola vez y atiende a todos los `<a>` de la pagina
	 * cuyo href figure en `previews`, incluidos los que vienen dentro de textos con HTML.
	 */
	let { previews }: { previews: Record<string, LinkPreviewData> } = $props();

	const WIDTH = 288;
	const GAP = 8;
	/** Alto que hace falta arriba del link para abrir hacia arriba */
	const ROOM = 180;
	const ID = 'link-preview';

	let shown = $state<{ data: LinkPreviewData; left: number; top: number; above: boolean }>();
	let anchor: HTMLAnchorElement | undefined;

	function hide() {
		anchor?.removeAttribute('aria-describedby');
		anchor = undefined;
		shown = undefined;
	}

	function show(target: EventTarget | null) {
		const link = target instanceof Element ? target.closest('a') : null;
		const data = link && previews[link.getAttribute('href') ?? ''];
		if (!link || !data || link === anchor) return;
		hide();
		// si el link ocupa dos renglones, se usa el primero
		const rect = link.getClientRects()[0] ?? link.getBoundingClientRect();
		const width = document.documentElement.clientWidth;
		const above = rect.top > ROOM;
		anchor = link;
		link.setAttribute('aria-describedby', ID);
		shown = {
			data,
			left: Math.max(GAP, Math.min(rect.left, width - WIDTH - GAP)),
			top: above ? rect.top - GAP : rect.bottom + GAP,
			above
		};
	}

	function leave(event: PointerEvent | FocusEvent) {
		if (!anchor || (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget)))
			return;
		if (event.target instanceof Node && anchor.contains(event.target)) hide();
	}

	onMount(() => {
		// con el dedo no hay hover: el toque abre el link directamente
		const over = (event: PointerEvent) => event.pointerType === 'mouse' && show(event.target);
		const focus = (event: FocusEvent) =>
			event.target instanceof Element &&
			event.target.matches(':focus-visible') &&
			show(event.target);
		const key = (event: KeyboardEvent) => event.key === 'Escape' && hide();

		document.addEventListener('pointerover', over);
		document.addEventListener('pointerout', leave);
		document.addEventListener('focusin', focus);
		document.addEventListener('focusout', leave);
		document.addEventListener('keydown', key);
		window.addEventListener('scroll', hide, { passive: true });
		return () => {
			document.removeEventListener('pointerover', over);
			document.removeEventListener('pointerout', leave);
			document.removeEventListener('focusin', focus);
			document.removeEventListener('focusout', leave);
			document.removeEventListener('keydown', key);
			window.removeEventListener('scroll', hide);
		};
	});
</script>

{#if shown}
	<div
		id={ID}
		role="tooltip"
		class="pointer-events-none fixed z-[70] rounded-lg border border-base-300 bg-base-200 font-sans text-base-content shadow-2xl"
		class:-translate-y-full={shown.above}
		style:left="{shown.left}px"
		style:top="{shown.top}px"
		style:width="{WIDTH}px"
		transition:fade={{ duration: 120 }}
	>
		<div class="flex flex-col gap-1 p-3">
			<span class="kicker">{shown.data.site} ↗</span>
			<span class="line-clamp-3 text-sm leading-snug font-bold">{shown.data.title}</span>
			{#if shown.data.description}
				<span class="line-clamp-3 text-xs leading-snug text-base-content/70">
					{shown.data.description}
				</span>
			{/if}
		</div>
	</div>
{/if}
