<script lang="ts">
	import { onDestroy } from 'svelte';
	import { base } from '$app/paths';
	import { locale, setLocale, t, type Locale } from '$lib/i18n';

	let { open = $bindable(false) }: { open?: boolean } = $props();

	// Cada idioma se nombra en su propio idioma, asi lo reconoce quien no entiende el actual
	const OPTIONS: { id: Locale; name: string; shirt: string }[] = [
		{ id: 'es', name: 'Español', shirt: 'lang/argentina.webp' },
		{ id: 'en', name: 'English', shirt: 'lang/england.webp' }
	];
	/** Cuanto dura la animacion de la camiseta elegida antes de cerrar */
	const PICK_MS = 450;

	let dialog = $state<HTMLDialogElement>();
	let picked = $state<Locale | null>(null);
	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) {
			picked = null;
			dialog.showModal();
		} else if (!open && dialog.open) {
			dialog.close();
		}
	});

	function choose(id: Locale) {
		if (picked) return;
		picked = id;
		timer = setTimeout(() => {
			setLocale(id);
			open = false;
		}, PICK_MS);
	}

	function closed() {
		clearTimeout(timer);
		open = false;
	}

	onDestroy(() => clearTimeout(timer));
</script>

<!-- <dialog> nativo: encierra el foco y se cierra con Escape. Las teclas no llegan a la pagina de atras. -->
<dialog
	bind:this={dialog}
	class="modal"
	aria-labelledby="language-title"
	onclose={closed}
	onkeydown={(event) => event.stopPropagation()}
>
	<div
		class="modal-box flex h-dvh max-h-none w-screen max-w-none flex-col items-center justify-center gap-8 bg-base-100/95 p-4 backdrop-blur-md"
	>
		<button
			type="button"
			class="btn absolute top-4 right-4 btn-circle btn-ghost text-xl"
			aria-label={$t('lang.close')}
			onclick={() => (open = false)}>×</button
		>

		<h2 id="language-title" class="text-center text-3xl md:text-5xl">{$t('lang.choose')}</h2>

		<div class="grid w-full max-w-4xl grid-cols-2 gap-4 md:gap-12">
			{#each OPTIONS as option (option.id)}
				<button
					type="button"
					class="shirt group flex cursor-pointer flex-col items-center gap-4 outline-none"
					class:picked={picked === option.id}
					class:discarded={picked !== null && picked !== option.id}
					lang={option.id}
					aria-current={$locale === option.id ? 'true' : undefined}
					onclick={() => choose(option.id)}
				>
					<img src="{base}/{option.shirt}" alt="" class="h-[45dvh] w-full object-contain" />
					<span class="font-sans text-lg font-bold tracking-wide uppercase md:text-2xl">
						{option.name}
					</span>
					<span
						class="h-1 w-16 origin-center scale-x-0 rounded-full bg-primary transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 group-aria-current:scale-x-100"
					></span>
				</button>
			{/each}
		</div>
	</div>
</dialog>

<style>
	.shirt {
		opacity: 0.45;
		transition:
			opacity 0.45s ease,
			transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
			filter 0.45s ease;
	}
	.shirt:hover,
	.shirt:focus-visible {
		opacity: 1;
		transform: translateY(-0.75rem) scale(1.04);
		filter: drop-shadow(0 1.5rem 2rem rgb(0 0 0 / 0.55));
	}
	.shirt.picked {
		opacity: 1;
		transform: translateY(-1rem) scale(1.12);
	}
	.shirt.discarded {
		opacity: 0.08;
		transform: scale(0.9);
	}
	/* sin mouse no hay hover: las camisetas se ven casi enteras desde el principio */
	@media (hover: none) {
		.shirt:not(.discarded) {
			opacity: 0.9;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.shirt {
			transition: opacity 0.2s ease;
			transform: none !important;
		}
	}
</style>
