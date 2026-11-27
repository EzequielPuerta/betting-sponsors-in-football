<script lang="ts">
	import { onMount } from 'svelte';
	import { dataStore } from '$lib/stores/dataStore';
	import { useText } from '../../text';
	import Shirt from './Shirt.svelte';

	/**
	 * Brasil, un club por camiseta y a lo ancho. Todavia no hay camisetas posteriores a la prohibicion, asi que
	 * no se despintan: al llegar a la pantalla se van pintando las que la llevaban, al ritmo del contador.
	 */
	const text = useText();

	const WAIT_MS = 500;
	const EVERY_MS = 160;

	// el texto solo se muestra con los datos ya cargados
	const brazil = $derived($dataStore.global!.regulations.find((r) => r.id === 'brazil')!.before);

	let figure = $state<HTMLElement>();
	let painted = $state(0);

	onMount(() => {
		let timer: ReturnType<typeof setTimeout> | undefined;
		const step = () => {
			if (painted >= brazil.bet) return;
			painted += 1;
			timer = setTimeout(step, EVERY_MS);
		};
		const seen = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				seen.disconnect();
				if (matchMedia('(prefers-reduced-motion: reduce)').matches) painted = brazil.bet;
				else timer = setTimeout(step, WAIT_MS);
			},
			{ threshold: 1 }
		);
		seen.observe(figure!);
		return () => {
			seen.disconnect();
			clearTimeout(timer);
		};
	});
</script>

<figure bind:this={figure} class="flex flex-col gap-3 py-2 font-sans">
	<!-- en pantallas angostas, dos filas; en el resto, todos los clubes en una -->
	<div
		class="grid grid-cols-10 gap-1 md:grid-cols-[repeat(var(--clubs),minmax(0,1fr))]"
		style:--clubs={brazil.kits}
	>
		{#each { length: brazil.kits }, i (i)}
			<Shirt body={i < painted} sleeve={i < painted} />
		{/each}
	</div>
	<figcaption class="text-center">
		<span class="sr-only">{text('common.count', brazil)} {text('regulations.with')}</span>
		<span aria-hidden="true">
			<span class="text-3xl font-extrabold text-primary tabular-nums md:text-4xl">
				{text('common.count', { bet: painted, kits: brazil.kits })}
			</span>
			<span class="block text-xs text-base-content/60">
				{text('regulations.brazilShirts', { season: brazil.season })}
			</span>
		</span>
	</figcaption>
</figure>
