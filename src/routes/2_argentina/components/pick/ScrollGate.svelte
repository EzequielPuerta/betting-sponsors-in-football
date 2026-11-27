<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { t } from '../../text';
	import { MAX_PICKS } from '$lib/constants/picks';
	import { navigating } from '$lib/stores/navigation';
	import { pickedIds } from '$lib/stores/picks';

	let { targetId }: { targetId: string } = $props();

	const missing = $derived(MAX_PICKS - $pickedIds.length);

	let blocked = $state(false);
	let lastY = 0;
	let timer: ReturnType<typeof setTimeout> | undefined;

	/**
	 * Mientras falten partidos por elegir, la pagina no baja de donde termina la escena `targetId`:
	 * el lector puede volver para arriba, pero no seguir leyendo sin haber elegido.
	 */
	function limit(): number | null {
		const el = document.getElementById(targetId);
		if (!el) return null;
		return el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
	}

	function clamp() {
		const previous = lastY;
		lastY = window.scrollY;
		// solo frena a quien intenta pasar desde arriba: no a quien salto mas abajo con la barra de avance
		if (missing <= 0 || $navigating) return;
		const max = limit();
		if (max === null || window.scrollY <= max || previous > max + 1) return;
		window.scrollTo({ top: max, behavior: 'instant' });
		blocked = true;
		clearTimeout(timer);
		timer = setTimeout(() => (blocked = false), 3000);
	}

	$effect(() => {
		if (missing <= 0) blocked = false;
	});

	onMount(() => {
		lastY = window.scrollY;
		window.addEventListener('scroll', clamp, { passive: true });
		return () => {
			window.removeEventListener('scroll', clamp);
			clearTimeout(timer);
		};
	});
</script>

{#if blocked && missing > 0}
	<div
		class="pointer-events-none fixed inset-x-0 bottom-10 z-50 flex justify-center px-4"
		transition:fade={{ duration: 200 }}
		role="status"
	>
		<p
			class="border border-primary bg-base-100 px-4 py-2 font-sans text-sm font-semibold shadow-lg"
		>
			{$t(missing === 1 ? 'gate.one' : 'gate.many', { missing })}
		</p>
	</div>
{/if}
