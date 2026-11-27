<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { GeoPlot } from '@fundar/data-chart-telling';
	import type { World } from '$lib/types/brands';

	/** El planeta de fondo, solo decorativo: gira solo y, al elegir un pais, se da vuelta para mostrarlo */
	let {
		world,
		size,
		highlighted,
		target,
		active
	}: {
		world: World;
		/** Lado del cuadrado donde se dibuja, en pixeles */
		size: number;
		/** Paises coloreados, con su opacidad (0 a 1) */
		highlighted: Record<string, number>;
		/** [longitud, latitud] a mostrar en el centro; null = gira libre */
		target: [number, number] | null;
		/** Esta en pantalla: si no, no se anima */
		active: boolean;
	} = $props();

	/** Grados por segundo */
	const SPEED = 6;
	const TILT = -8;
	const TURN_MS = 1200;

	/** Punto del globo que queda en el centro */
	let view = $state<[number, number]>([-50, TILT]);
	let turn: { from: [number, number]; to: [number, number]; start: number } | null = null;
	let still = false;

	$effect(() => {
		const goal = target;
		untrack(() => {
			if (!goal) {
				turn = null;
				return;
			}
			// por el camino mas corto
			const lon = view[0] + ((((goal[0] - view[0]) % 360) + 540) % 360) - 180;
			if (still) view = [lon, goal[1]];
			else turn = { from: view, to: [lon, goal[1]], start: performance.now() };
		});
	});

	$effect(() => {
		if (!active) return;
		let frame = 0;
		let last = performance.now();
		const step = (now: number) => {
			frame = requestAnimationFrame(step);
			// 30 cuadros por segundo alcanzan y cuestan la mitad
			if (now - last < 32) return;
			const elapsed = Math.min(now - last, 100) / 1000;
			last = now;
			if (turn) {
				const at = Math.min(1, Math.max(0, (now - turn.start) / TURN_MS));
				const eased = at < 0.5 ? 4 * at ** 3 : 1 - (-2 * at + 2) ** 3 / 2;
				view = [
					turn.from[0] + (turn.to[0] - turn.from[0]) * eased,
					turn.from[1] + (turn.to[1] - turn.from[1]) * eased
				];
				if (at === 1) turn = null;
			} else if (!target && !still) {
				// la superficie se mueve hacia la derecha
				view = [view[0] - SPEED * elapsed, view[1] + (TILT - view[1]) * 0.05];
			}
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	});

	onMount(() => {
		still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	const LAND = 'color-mix(in srgb, var(--color-base-content) 14%, var(--color-base-200))';
	const ANALYZED = 'color-mix(in srgb, var(--color-base-content) 24%, var(--color-base-200))';

	const segments = $derived({
		default: [{ styles: { fill: ANALYZED, stroke: 'var(--color-base-200)', strokeWidth: 0.6 } }],
		land: [{ styles: { fill: LAND, stroke: LAND } }],
		...Object.fromEntries(
			Object.entries(highlighted).map(([country, fillOpacity]) => [
				country,
				[
					{
						styles: {
							fill: 'var(--color-primary)',
							fillOpacity,
							// el contorno lo distingue aunque le toque poco color
							stroke: 'var(--color-primary)',
							strokeWidth: 1.5
						}
					}
				]
			])
		)
	});
</script>

<div class="pointer-events-none relative" aria-hidden="true">
	<GeoPlot
		width={size}
		height={size}
		data={world}
		featureId={(feature) => String(feature.properties?.name)}
		{segments}
		markers={[
			{
				type: 'sphere',
				behind: true,
				styles: { fill: 'var(--color-base-200)', stroke: 'var(--color-base-300)', strokeWidth: 2 }
			}
		]}
		coordinates={{ projection: { type: 'orthographic', rotate: [-view[0], -view[1]] } }}
	/>
	<!-- luz desde arriba a la izquierda y bordes en sombra: que se note que es una esfera -->
	<div class="shade absolute inset-0 rounded-full"></div>
</div>

<style>
	.shade {
		background: radial-gradient(
			circle at 36% 32%,
			rgb(255 255 255 / 0.07),
			transparent 38%,
			rgb(0 0 0 / 0.35) 60%,
			rgb(0 0 0 / 0.75) 71%
		);
		box-shadow: 0 0 60px 4px color-mix(in srgb, var(--match-plain) 28%, transparent);
	}
</style>
