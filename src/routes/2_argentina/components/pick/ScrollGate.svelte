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
	/** El lector ya esta mas abajo con permiso (salto con la barra de avance, o paso habiendo elegido) */
	let past = false;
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

	function stop(max: number) {
		window.scrollTo({ top: max, behavior: 'instant' });
		blocked = true;
		clearTimeout(timer);
		timer = setTimeout(() => (blocked = false), 3000);
	}

	function clamp() {
		const max = limit();
		if (max === null) return;
		const beyond = window.scrollY > max + 1;
		// no depende de donde estaba antes: un scroll fuerte llega en varios eventos ya pasado el limite
		if (!beyond || missing <= 0 || $navigating) past = beyond;
		else if (!past) stop(max);
	}

	/** La rueda se frena antes de moverse, para que no se vea el rebote */
	function wheel(event: WheelEvent) {
		if (event.ctrlKey || event.deltaY <= 0 || missing <= 0 || past || $navigating) return;
		const max = limit();
		if (max === null || window.scrollY + event.deltaY <= max) return;
		event.preventDefault();
		stop(max);
	}

	$effect(() => {
		if (missing <= 0) blocked = false;
	});

	onMount(() => {
		// si la pagina se recarga mas abajo, no se lo trae de vuelta
		const max = limit();
		past = max !== null && window.scrollY > max + 1;
		window.addEventListener('scroll', clamp, { passive: true });
		window.addEventListener('wheel', wheel, { passive: false });
		return () => {
			window.removeEventListener('scroll', clamp);
			window.removeEventListener('wheel', wheel);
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
