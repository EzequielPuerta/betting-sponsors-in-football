<script lang="ts">
	import { onMount } from 'svelte';
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import { useText } from '../text';

	/**
	 * 'first': todo lo que se identifico en la primera pasada y, en el segundo momento, solo los sponsors.
	 * 'second': los sponsors de la primera pasada y, en el segundo momento, lo que sumo la segunda (con las fotos giradas).
	 */
	let { variant = 'first' }: { variant?: 'first' | 'second' } = $props();

	const text = useText();
	const key = (name: string) => `${variant === 'first' ? 'boxes' : 'boxesSecond'}.${name}`;

	/** Espera antes de pasar a solo sponsors, para llegar a ver el primer grafico */
	const WAIT_MS = 1500;
	/** Ejes en escala logaritmica y con el mismo rango: la diagonal es donde ancho y alto coinciden */
	const MIN = 4;
	const MAX = 1600;
	const TICKS = [10, 100, 1000];
	const MARGIN = { left: 44, bottom: 34, top: 8, right: 10 };

	// los tamaños se bajan con el resto de los datos, al entrar a la pagina
	const sizes = $derived($dataStore.boxSizes);
	let figure = $state<HTMLElement>();
	let canvas = $state<HTMLCanvasElement>();
	let width = $state(0);
	/** Solo los sponsors, o todo lo que se identifico (sponsor, fabricante y club) */
	let later = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	let visible = $state(false);
	let switched = false;

	const side = $derived(Math.min(width, 640));
	const count = (list?: number[]) => (list ? list.length / 2 : 0);
	const identified = $derived.by(() => {
		if (!sizes) return 0;
		if (variant === 'second') return count(sizes.sponsor);
		return count(sizes.sponsor) + (later ? 0 : count(sizes.club) + count(sizes.maker));
	});

	/** Parte de las cajas (0 a 1) que queda por encima de la diagonal (mas altas que anchas) y por debajo */
	const split = (list: number[]) => {
		let above = 0;
		for (let i = 0; i < list.length; i += 2) if (list[i + 1] > list[i]) above++;
		const total = count(list) || 1;
		return { above: above / total, below: 1 - above / total };
	};
	/** Los dos grupos de barras: el segundo aparece cuando el grafico pasa a mostrar la segunda pasada */
	const groups = $derived(
		sizes
			? [
					{ id: 'first', n: count(sizes.sponsor), color: 'bg-primary', ...split(sizes.sponsor) },
					{ id: 'second', n: count(sizes.second), color: 'bg-secondary', ...split(sizes.second) }
				]
			: []
	);

	function draw() {
		if (!canvas || !sizes || side === 0) return;
		const dpr = window.devicePixelRatio || 1;
		canvas.width = side * dpr;
		canvas.height = side * dpr;
		const ctx = canvas.getContext('2d')!;
		ctx.scale(dpr, dpr);
		const style = getComputedStyle(canvas);
		const ink = style.color;
		const root = getComputedStyle(document.documentElement);
		const orange = root.getPropertyValue('--color-primary').trim();
		const blue = root.getPropertyValue('--color-secondary').trim();

		const plotW = side - MARGIN.left - MARGIN.right;
		const plotH = side - MARGIN.top - MARGIN.bottom;
		const span = Math.log(MAX / MIN);
		const px = (v: number) => MARGIN.left + (Math.log(v / MIN) / span) * plotW;
		const py = (v: number) => MARGIN.top + plotH - (Math.log(v / MIN) / span) * plotH;

		ctx.font = '11px "Source Sans 3", sans-serif';
		ctx.fillStyle = ink;
		ctx.strokeStyle = ink;

		// cuadricula y ejes
		ctx.globalAlpha = 0.15;
		ctx.lineWidth = 1;
		for (const t of TICKS) {
			ctx.beginPath();
			ctx.moveTo(px(t), MARGIN.top);
			ctx.lineTo(px(t), MARGIN.top + plotH);
			ctx.moveTo(MARGIN.left, py(t));
			ctx.lineTo(MARGIN.left + plotW, py(t));
			ctx.stroke();
		}
		ctx.globalAlpha = 0.7;
		ctx.textAlign = 'center';
		for (const t of TICKS) ctx.fillText(String(t), px(t), side - MARGIN.bottom + 14);
		ctx.textAlign = 'right';
		for (const t of TICKS) ctx.fillText(String(t), MARGIN.left - 6, py(t) + 4);
		ctx.textAlign = 'center';
		ctx.fillText(text(key('x')), MARGIN.left + plotW / 2, side - 6);
		ctx.save();
		ctx.translate(11, MARGIN.top + plotH / 2);
		ctx.rotate(-Math.PI / 2);
		ctx.fillText(text(key('y')), 0, 0);
		ctx.restore();

		// los puntos: primero lo que no se identifico, encima lo identificado
		const layer = (list: number[], color: string, alpha: number, dot = 1.6) => {
			ctx.globalAlpha = alpha;
			ctx.fillStyle = color;
			for (let i = 0; i < list.length; i += 2) {
				// los tamaños vienen en pixeles enteros: se reparten dentro de su pixel para que no se vea la grilla
				const jx = (Math.imul(i + 1, 2654435761) >>> 0) / 4294967296 - 0.5;
				const jy = (Math.imul(i + 2, 2246822519) >>> 0) / 4294967296 - 0.5;
				ctx.fillRect(px(list[i] + jx) - dot / 2, py(list[i + 1] + jy) - dot / 2, dot, dot);
			}
		};
		ctx.save();
		ctx.beginPath();
		ctx.rect(MARGIN.left, MARGIN.top, plotW, plotH);
		ctx.clip();
		layer(sizes.unmatched, ink, 0.22);
		if (variant === 'first' && !later) {
			layer(sizes.club, orange, 0.4);
			layer(sizes.maker, orange, 0.4);
		}
		layer(sizes.sponsor, orange, 0.4);
		// lo que sumo la segunda pasada: pocos puntos, mas grandes y sin transparencia para que se vean
		if (variant === 'second' && later) layer(sizes.second, blue, 0.95, 3.4);

		// diagonal: alto igual a ancho
		ctx.globalAlpha = 0.8;
		ctx.strokeStyle = ink;
		ctx.setLineDash([5, 4]);
		ctx.beginPath();
		ctx.moveTo(px(MIN), py(MIN));
		ctx.lineTo(px(MAX), py(MAX));
		ctx.stroke();
		ctx.restore();
	}

	$effect(() => {
		// vuelve a dibujar con otro tamaño, otro paso o cuando llegan los datos
		void [side, later, sizes];
		draw();
	});

	// al verse el grafico con los datos ya cargados, pasa solo a mostrar los sponsors (una sola vez)
	$effect(() => {
		if (!visible || !sizes || switched) return;
		switched = true;
		timer = setTimeout(() => (later = true), WAIT_MS);
	});

	function show(next: boolean) {
		clearTimeout(timer);
		switched = true;
		later = next;
	}

	onMount(() => {
		const seen = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				seen.disconnect();
				visible = true;
			},
			{ threshold: 0.7 }
		);
		seen.observe(figure!);
		return () => {
			seen.disconnect();
			clearTimeout(timer);
		};
	});
</script>

<figure bind:this={figure} class="font-sans">
	<figcaption class="mb-3">
		<h4 class="text-xl font-bold">{text(key('title'))}</h4>
		<p class="text-sm text-base-content/60">{text(key('unit'))}</p>
	</figcaption>

	<ul class="mb-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-base-content/70">
		<li class="flex items-center gap-1.5">
			<span class="inline-block size-3 rounded-full bg-base-content/30"></span>
			{text(key('none'), { n: $fmt.number(count(sizes?.unmatched)) })}
		</li>
		<li class="flex items-center gap-1.5">
			<span class="inline-block size-3 rounded-full bg-primary"></span>
			{text(key(variant === 'first' && !later ? 'all' : 'sponsors'), {
				n: $fmt.number(identified)
			})}
		</li>
		{#if variant === 'second' && later}
			<li class="flex items-center gap-1.5">
				<span
					class="inline-block size-3 rounded-full"
					style:background-color="var(--color-secondary)"
				></span>
				{text(key('added'), { n: $fmt.number(count(sizes?.second)) })}
			</li>
		{/if}
	</ul>

	<div
		bind:clientWidth={width}
		role="img"
		aria-label={text(key('aria'))}
		class="mx-auto max-w-160"
		style:min-height="{side}px"
	>
		<canvas
			bind:this={canvas}
			class="mx-auto block text-base-content"
			style:width="{side}px"
			style:height="{side}px"
		></canvas>
	</div>

	<div class="join mt-3 flex justify-center">
		{#each [false, true] as next (next)}
			<button
				type="button"
				class="btn join-item btn-xs {later === next ? 'btn-primary' : 'btn-outline'}"
				aria-pressed={later === next}
				onclick={() => show(next)}
			>
				{text(key(next ? 'buttonLater' : 'buttonFirst'))}
			</button>
		{/each}
	</div>

	{#if variant === 'second'}
		<!-- el espacio del segundo grupo se reserva desde el principio, asi no empuja el texto al aparecer -->
		<div class="mx-auto mt-8 flex max-w-160 flex-col gap-5">
			{#each groups as group (group.id)}
				<div
					class="flex flex-col gap-1.5 transition-opacity duration-700 motion-reduce:transition-none"
					class:opacity-0={group.id === 'second' && !later}
					aria-hidden={group.id === 'second' && !later}
				>
					<p class="text-sm font-semibold">
						{text(`boxesSecond.${group.id}Group`, { n: $fmt.number(group.n) })}
					</p>
					{#each [['below', group.below], ['above', group.above]] as const as [side, value] (side)}
						<div
							class="grid grid-cols-[1fr_3.5rem] items-center gap-x-3 gap-y-0.5 sm:grid-cols-[17rem_1fr_3.5rem]"
						>
							<span class="col-span-2 text-xs text-base-content/70 sm:col-span-1">
								{text(`boxesSecond.${side}`)}
							</span>
							<div class="h-3 bg-base-300">
								<div class="h-full {group.color}" style:width="{value * 100}%"></div>
							</div>
							<span class="text-right text-sm font-bold tabular-nums">{$fmt.percent(value)}</span>
						</div>
					{/each}
				</div>
			{/each}
		</div>
	{/if}
</figure>
