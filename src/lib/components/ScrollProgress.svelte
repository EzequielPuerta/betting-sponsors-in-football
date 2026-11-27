<script lang="ts">
	import { onMount, tick, type Snippet } from 'svelte';
	import { fade } from 'svelte/transition';
	import { t } from '$lib/i18n';
	import { navigating } from '$lib/stores/navigation';

	type Marker = {
		/** Selector CSS de la seccion */
		id: string;
		label: string;
	};

	let { children, markers = [] }: { children: Snippet; markers?: Marker[] } = $props();

	let container: HTMLElement;
	let progress = $state(0);
	let visible = $state(false);
	let positions = $state<Record<string, number>>({});

	onMount(() => {
		function update() {
			const rect = container.getBoundingClientRect();
			const top = window.scrollY + rect.top;
			const range = rect.height - window.innerHeight;
			if (range <= 0) return;

			const raw = (window.scrollY - top) / range;
			progress = Math.max(0, Math.min(100, raw * 100));
			// medio pixel de margen: al saltar a la primera seccion el scroll queda justo en el borde
			visible = window.scrollY >= top - 1 && raw <= 1;

			// la pagina crece mientras se monta: las posiciones se vuelven a leer cada vez
			positions = Object.fromEntries(
				markers.flatMap(({ id }) => {
					const el = document.querySelector(id);
					if (!el) return [];
					const offset = window.scrollY + el.getBoundingClientRect().top - top;
					return [[id, Math.max(0, Math.min(100, (offset / range) * 100))]];
				})
			);
		}

		let frame: number | undefined;
		const observer = new ResizeObserver(() => {
			if (frame !== undefined) cancelAnimationFrame(frame);
			frame = requestAnimationFrame(update);
		});
		observer.observe(container);
		window.addEventListener('scroll', update, { passive: true });
		update();

		return () => {
			window.removeEventListener('scroll', update);
			if (frame !== undefined) cancelAnimationFrame(frame);
			observer.disconnect();
		};
	});

	/** Espera a que el scroll deje de moverse */
	const settled = () =>
		new Promise<void>((resolve) => {
			let last = window.scrollY;
			const check = () => {
				if (window.scrollY === last) return resolve();
				last = window.scrollY;
				setTimeout(check, 120);
			};
			setTimeout(check, 120);
		});

	/**
	 * Va a la seccion y corrige hasta que quede arriba: lo que se monta mientras tanto corre el destino,
	 * asi que un solo `scrollIntoView` no alcanza.
	 */
	async function goTo(selector: string) {
		navigating.set(true);
		await tick();
		for (let attempt = 0; attempt < 6; attempt++) {
			const el = document.querySelector(selector);
			if (!el || (attempt > 0 && Math.abs(el.getBoundingClientRect().top) < 2)) break;
			el.scrollIntoView({ behavior: attempt === 0 ? 'smooth' : 'instant', block: 'start' });
			await settled();
		}
		navigating.set(false);
	}
</script>

<div bind:this={container}>
	{@render children()}
</div>

{#if visible}
	<nav
		class="pointer-events-none fixed inset-x-0 bottom-0 z-40"
		aria-label={$t('progress.label')}
		transition:fade={{ duration: 200 }}
	>
		<div class="relative h-1.5 w-full">
			<progress
				class="progress absolute inset-0 block h-1.5 w-full rounded-none progress-primary"
				value={progress}
				max="100"
			></progress>
			{#each markers as marker, i (marker.id)}
				{#if positions[marker.id] !== undefined}
					{@const at = positions[marker.id]}
					<!-- el numero queda dentro de la pantalla tambien en los extremos -->
					<button
						type="button"
						class="pointer-events-auto absolute bottom-0 flex size-6 cursor-pointer items-center justify-center rounded-full border-2 border-primary bg-base-100 font-sans text-xs font-bold md:tooltip md:tooltip-top md:tooltip-primary"
						class:md:tooltip-right={at < 10}
						data-tip={marker.label}
						aria-label={marker.label}
						style:left="clamp(0px, calc({at}% - 0.75rem), calc(100% - 1.5rem))"
						onclick={() => goTo(marker.id)}
					>
						{i + 1}
					</button>
				{/if}
			{/each}
		</div>
	</nav>
{/if}
