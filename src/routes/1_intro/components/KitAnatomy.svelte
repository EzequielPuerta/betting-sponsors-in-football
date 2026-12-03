<script lang="ts">
	import { base } from '$app/paths';
	import KitLink from '$lib/components/KitLink.svelte';
	import { dataStore } from '$lib/stores/dataStore';
	import { fmt } from '$lib/utils/format';
	import { useData, useText } from '../text';

	const text = useText();
	const dataName = useData();

	// el texto solo se muestra con los datos ya cargados
	const kit = $derived($dataStore.global!.anatomy);

	/** La caja en la que esta el mouse (o la ultima que se toco) */
	let active = $state<number | null>(null);
	const current = $derived(kit.boxes.find((box) => box.n === active));

	const pct = (value: number) => `${value * 100}%`;

	/** Las cajas que se asignaron a una marca van en azul; el resto, en gris oscuro */
	const assigned = (status: string) => status === 'auto';

	function enter(n: number) {
		active = n;
	}
	/** Con el mouse, al salir se apaga; en pantalla tactil queda la ultima que se toco */
	function leave(event: PointerEvent) {
		if (event.pointerType === 'mouse') active = null;
	}
</script>

<!--
	Lo mismo que muestra el dashboard al revisar una camiseta, con el estilo de las de la Premier: la foto llena el alto de
	la tarjeta y las cajas se agrandan al pasar el mouse, igual que su fila. Debajo, como se decidio lo de la fila elegida.
-->
<figure class="font-sans">
	<figcaption class="mb-4">
		<h4 class="text-xl font-bold">{text('anatomy.title')}</h4>
		<p class="text-sm text-base-content/60">{text('anatomy.unit')}</p>
	</figcaption>

	<article class="flex flex-col border border-base-300 bg-base-200">
		<div class="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
			<!-- sin `md:aspect-auto` la foto fija el alto; en pantalla ancha el alto lo da la lista y la foto lo llena -->
			<div
				class="[container-type:size] relative flex aspect-square items-center justify-center bg-white md:aspect-auto"
			>
				<!-- las cajas van en porcentajes de la imagen, asi acompañan cualquier tamaño -->
				<div class="relative">
					<img
						src="{base}/{kit.image}"
						alt={kit.team}
						class="block h-auto w-auto max-w-full"
						style:max-height="100cqh"
					/>
					{#each kit.boxes as box (box.n)}
						{@const [x0, y0, x1, y1] = box.box}
						<div
							class="absolute border-2 transition-all {assigned(box.status)
								? 'z-10 border-secondary'
								: 'border-neutral-700/80'}"
							class:scale-125={active === box.n}
							class:shadow-lg={active === box.n}
							style:background-color={assigned(box.status)
								? 'color-mix(in srgb, var(--color-secondary) 20%, transparent)'
								: undefined}
							style:left={pct(x0)}
							style:top={pct(y0)}
							style:width={pct(x1 - x0)}
							style:height={pct(y1 - y0)}
							role="presentation"
							onpointerenter={() => enter(box.n)}
							onpointerleave={leave}
						>
							<span
								class="absolute -top-2.5 -left-2.5 flex size-5 items-center justify-center rounded-full text-[11px] font-bold text-white {assigned(
									box.status
								)
									? 'bg-secondary'
									: 'bg-neutral-700'}"
							>
								{box.n}
							</span>
						</div>
					{/each}
				</div>
				<KitLink url={kit.url} archive={kit.archive} />
			</div>

			<div class="flex flex-col gap-2 p-3">
				<h5 class="text-lg font-bold">
					{kit.team}
					<span class="text-sm font-normal text-base-content/60">{kit.season}</span>
				</h5>
				<ol class="flex flex-col gap-1 text-sm">
					{#each kit.boxes as box (box.n)}
						<li
							class="flex cursor-default gap-3 border px-2 py-1.5 {assigned(box.status)
								? 'border-secondary/60'
								: 'border-base-300'} {active === box.n ? 'bg-base-300' : ''}"
							onpointerenter={() => enter(box.n)}
							onpointerleave={leave}
						>
							<span
								class="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white {assigned(
									box.status
								)
									? 'bg-secondary'
									: 'bg-neutral-700'}"
							>
								{box.n}
							</span>
							<img
								src="{base}/{box.crop}"
								alt=""
								loading="lazy"
								class="size-12 shrink-0 bg-white object-contain"
							/>
							<div class="flex min-w-0 flex-col gap-1">
								<p class="flex flex-wrap items-center gap-x-2 gap-y-1">
									<span class="font-bold {box.text ? '' : 'font-normal text-base-content/60'}">
										{box.text ?? text('anatomy.noText')}
									</span>
									<span class="rounded-full bg-base-100 px-2 py-0.5 text-xs">
										{text(`anatomy.${box.status}`)}
									</span>
									{#if box.match && box.type && box.how}
										<span class="rounded-full bg-base-100 px-2 py-0.5 text-xs">
											{box.match}
											<span class="text-base-content/60">
												({text(`anatomy.${box.type}`)}, {text(`anatomy.${box.how}`)})
											</span>
										</span>
									{/if}
								</p>
								<ul class="flex flex-wrap gap-1 text-xs text-base-content/70">
									<li class="rounded-full bg-base-100/60 px-2 py-0.5">
										{dataName('region', box.region)}
									</li>
									{#if box.ocr !== null}
										<li class="rounded-full bg-base-100/60 px-2 py-0.5">
											OCR {$fmt.number(box.ocr)}
										</li>
									{/if}
								</ul>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</div>

		<!-- el pie tiene el alto de dos lineas siempre, asi la tarjeta no salta al pasar de una fila a otra -->
		<p
			class="min-h-14 border-t border-base-300 px-3 py-2 text-sm text-base-content/80"
			aria-live="polite"
		>
			{#if current}
				{text(`anatomy.why${current.n}`, {
					text: current.text ?? '',
					match: current.match ?? '',
					score: current.score === null ? '' : $fmt.percent(current.score),
					ocr: current.ocr === null ? '' : $fmt.number(current.ocr)
				})}
			{:else}
				<span class="text-base-content/60">{text('anatomy.hint')}</span>
			{/if}
		</p>
	</article>
</figure>
